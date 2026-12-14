"""Render with python scripts/music/render.py [zero-based song numbers]."""
from pathlib import Path
import json
import subprocess
import sys

import imageio_ffmpeg
import numpy as np
from scores import SONGS
from synth import SR, drum, filt, note, pan, room, sweep

OUT = Path(__file__).resolve().parents[2] / 'src/lib/tracks'
SCALE = [0, 2, 3, 5, 7, 8, 10]


def degree(n):
    octave, index = divmod(n-1, 7)
    return SCALE[index] + octave*12


class Mix:
    def __init__(self, number):
        self.id = number
        self.song = SONGS[number]
        self.unit = 15/self.song['bpm']
        self.rng = np.random.default_rng(101+number)
        self.blocks = self.song['form'].split()
        length = sum(4 if b in ('intro','outro') else 8 for b in self.blocks)*16
        size = (round(SR*(self.unit*length+3)),2)
        self.dry, self.music, self.echo, self.send = (np.zeros(size,'f') for _ in range(4))
        self.duck = np.ones(size[0],'f')

    def put(self, pos, wave, gain, stereo=0, wet=0, echo=0, dry=False):
        time = pos + (self.song['swing'] if int(pos)%2 else 0)
        start = round(SR*self.unit*time)
        data = pan(wave,stereo)*gain
        span = slice(start,start+len(data))
        bus = self.dry if dry else self.music
        bus[span] += data
        if wet:
            self.send[span] += data*wet
        if echo:
            self.echo[span] += data*echo

    def hit(self, pos, name, gain, stereo=0, variant=0):
        wet = {'snare':.14,'clap':.3,'tom':.25}.get(name,.045)
        self.put(pos,drum(name,self.id,variant),gain,stereo,wet,dry=True)
        if name=='kick':
            start = round(pos*SR*self.unit)
            x = np.linspace(0,1,round(SR*self.unit*1.88))
            self.duck[start:start+len(x)] *= 1-.8*(1-x)**1.65

    def play(self, pos, voice, pitch, length, gain, stereo=0, wet=.18, echo=0):
        wave = note(voice,pitch,round(length*self.unit,4))
        self.put(pos,wave,gain,stereo,wet,echo)

    def beat(self, bar, section, i, big, fill):
        dnb = self.id==4
        if section=='break' or (section=='build' and i>=6):
            kicks = [0] if i in (0,6) else []
        elif dnb:
            kicks = [[0,10],[0,7,10],[0,10],[0,6,10,14]][i%4]
        elif self.id==2:
            kicks = [0,6,8,11] if i%2 else [0,8,10]
        else:
            kicks = [0,4,8,12]
        for k in kicks:
            if not fill or k < 12:
                self.hit(bar+k,'kick',.82 if k%4==0 else .73)
        if section=='break':
            if i>=4:
                self.hit(bar+8,'clap',.24)
            return
        if section=='build' and i>=4:
            for k in range(0,14 if fill else 16,2 if i<6 else 1):
                self.hit(bar+k,'snare',(.12+.065*(i-4)+.009*k)*(1 if k%2==0 else .74),.23*np.sin(k))
            return
        for k in [4,12]:
            if fill and k==12:
                continue
            if self.id!=1 or big:
                self.hit(bar+k,'snare',.61 if dnb else .44)
            self.hit(bar+k+.038,'clap',.27 if dnb else .47,-.09)
        if dnb:
            for k in ([3,7,9,15] if i%2 else [2,7,9,13]):
                self.hit(bar+k+.04,'snare',.105 if k!=7 else .21,-.25)
        for k in range(16):
            if fill and k>10:
                break
            if k%4==2:
                self.hit(bar+k,'open' if not dnb or k==14 else 'hat',.21 if big else .155,.26)
            elif k%2==0 or big or self.id in (1,3,4):
                self.hit(bar+k,'hat' if k%2==0 else 'tick',self.rng.uniform(.066,.16),-.3,k%3)
        if fill:
            for j,k in enumerate((11,12,14)):
                self.hit(bar+k,'tom' if self.id in (0,2) else 'snare',.32+.08*j,.38*(j-1),j)
        elif i%4==3:
            self.hit(bar+15,'snare',.26,-.22)

    def bass(self, bar, root, i, fill):
        # Sixteenth position, duration, interval in semitones
        lines = [
            [(2,1.76,0),(6,1.8,0),(10,1.7,0),(14,1.65,12 if i%2 else 0)],
            [(0,2.6,0),(3,1.4,12),(6,2.4,0),(10,1.5,7),(12,1.7,0),(15,.7,12)],
            [(k,1.65,12 if k in (6,14) else 0) for k in range(0,16,2)],
            [(0,2.4,0),(3,1.3,12),(5,.74,7),(6,2.5,0),(9,1,12),(11,1.65,0),(14,1.6,7)],
            [(0,5.7,0),(6,3.6,12),(10,5,0)] if i%2 else [(0,9,0),(10,3.7,0),(14,1.6,7)]
        ]
        voice = ['bounce','sub','motor','slap','reese'][self.id]
        for k,length,offset in lines[self.id]:
            if fill and k>=11:
                break
            if i%4==2 and k==6:
                offset = 7
            self.play(bar+k,voice,root+offset,length,.52 if self.id==3 else .49,wet=0)

    def chords(self, bar, notes, big, section, i, fill):
        voice = self.song['rhythm']
        if section=='break':
            voice = 'keys'
        patterns = {
            'rave': [(0,2.5),(3,1.7),(6,1.6),(8,1.6),(11,1.4),(14,1.4)],
            'piano': [(0,2.4),(3,1.6),(6,3.4),(10,1.6),(12,2.7)] if i%2==0
                     else [(0,2.5),(4,1.6),(7,2.4),(10,1.45),(14,1.55)],
            'pick': [(2,1),(4,.54),(5,.77),(8,.6),(10,1.4),(13,.74),(15,.65)],
            'strings': [(0,15)],
            'keys': [(0,7.5),(10,4)] if i%2 else [(0,13)]
        }
        for k, length in patterns[voice]:
            if (fill and k>=11) or (section=='verse' and k in (3,8,13)):
                continue
            for j,p in enumerate(notes):
                gain = {'keys':.15,'strings':.135,'piano':.21,'pick':.165,'rave':.125}[voice]
                self.play(bar+k+j*.021,voice,p,length,gain*self.rng.uniform(.77,1.08),(-1)**j*.42,.21,.075)
        if (big or section in ('break','build')) and voice!='strings':
            for j,p in enumerate(notes):
                self.play(bar,'strings',p,13 if fill else 15,.065,(-1)**j*.56,.32)
        if self.id==3 and voice=='pick':
            for k in (0,6,11):
                for p in notes:
                    self.play(bar+k,'keys',p,3.8,.128,-.26)
        if section in ('peak','lift','build') or self.id==2:
            for k in range(0,14 if fill else 16,1 if self.id==2 else 2):
                p = notes[[0,2,1,-1,2,1,-1,1][k%8]]
                self.play(bar+k,'pluck' if self.id==2 else 'glass',p+12,1.05,.088,
                          .54 if k%3 else -.54,.2,.18)

    def tune(self, bar, section, i, fill):
        hook = section in ('intro','drop','lift','peak','outro')
        part = self.song['hook' if hook else 'vocal']
        voice = self.song['lead' if hook else 'answer']
        if section=='solo':
            voice = self.song['solo']
            part = self.song['riff']
        if section=='break':
            voice = 'glass' if self.id!=4 else 'pulse'
        if section=='build' and i>=4:
            part = self.song['hook']
        if section=='verse' and i==3:
            return
        for event in part[i%len(part)].split():
            k,n,d = map(int,event.split(':'))
            if fill and k>=11:
                break
            pitch = self.song['tonic']+degree(n)
            volume = .32 if voice in ('lead','choir','ah') else .41
            if section=='solo' and i>=4:
                if self.id in (0,3):
                    self.play(bar+k,'pick',pitch-12,d*.8,.21,.36,.22)
                else:
                    self.play(bar+k,'glass',pitch+12,d*.7,.14,-.29,.25,.37)
            if section=='outro':
                volume *= .7
            self.play(bar+k,voice,pitch,d*.93,volume,.035,.3,.28)
            if section in ('lift','peak') or (self.id==4 and section=='drop'):
                self.play(bar+k,'pulse' if self.id!=2 else 'lead',pitch-12,d*.9,.185,-.15,.24)
            if section=='peak' and d>=3:
                self.play(bar+k,'choir',self.song['tonic']+degree(n-2),d*.78,.132,.38,.35)

    def arrange(self):
        bar = 0
        for block,section in enumerate(self.blocks):
            big = section in ('drop','lift','peak')
            progression = self.song[{'verse':'verse','break':'bridge','build':'bridge'}.get(section,'chorus')]
            size = 4 if section in ('intro','outro') else 8
            if section=='solo':
                progression = progression[:4]*2
            if section in ('drop','peak','break','intro'):
                self.hit(bar,'crash',.22,-.34)
                self.put(bar,sweep(self.unit*12,False),.12,.32)
            if section in ('build','intro') or self.blocks[block+1:block+2]==['drop']:
                self.put(bar+(size-2)*16,sweep(self.unit*31,True),.18)
            for i,key in enumerate(progression[:size]):
                root,*notes = self.song['chords'][key]
                fill = i==size-1
                self.beat(bar,section,i,big,fill)
                if section!='break' and not (section=='build' and i>=6):
                    self.bass(bar,root,i,fill)
                else:
                    self.play(bar,'sub',root,10,.245,wet=0)
                self.chords(bar,notes,big,section,i,fill)
                self.tune(bar,section,i,fill)
                bar += 16
        self.hit(bar,'kick',.78)
        self.hit(bar,'crash',.22)
        self.play(bar,'sub',self.song['chords'][self.song['verse'][0]][0],4,.4,wet=0)
        for n in (1,3,5,8):
            self.play(bar,'piano',self.song['tonic']-12+degree(n),5,.24,wet=.48,echo=.2)

    def master(self):
        for tap in range(1,5):
            delay = round(SR*self.unit*3*tap)
            self.music[delay:] += self.echo[:-delay,::(-1)**tap] * .55**(tap-1)
        del self.echo
        self.music += room(self.send)
        del self.send
        self.music *= self.duck[:,None]
        self.dry += self.music
        del self.music
        audio = filt(self.dry,29,'highpass').astype('f')
        audio[-SR:] *= np.linspace(1,0,SR)[:,None]
        rms = np.sqrt(np.mean(audio**2))
        return (np.tanh(audio*(.225/rms))*.945).astype('f')


def spectrum(audio, name):
    # Two energy envelopes at 30 Hz for the landscape. Reading this alongside
    # the audio avoids routing the browser's media session through Web Audio.
    mono = audio.mean(axis=1)
    frame = SR // 30
    def energy(hz, kind):
        samples = filt(mono, hz, kind).astype('f')
        block = samples[:len(samples)//frame*frame].reshape(-1,frame)
        rms = np.mean(block**2, axis=1)**.5
        return np.clip(rms / np.percentile(rms, 99.7)*255, 0, 255)
    np.column_stack([energy(120,'lowpass'),energy(4200,'highpass')]).astype('uint8').tofile(OUT/(name+'.bin'))


def render(index):
    mix = Mix(index)
    song = mix.song
    print('Arranging',song['title'],flush=True)
    mix.arrange()
    audio = mix.master()
    name = song['title'].lower().replace(' ','-')
    spectrum(audio, name)
    cmd = [imageio_ffmpeg.get_ffmpeg_exe(),'-loglevel','error','-y','-f','f32le','-ar',str(SR),
           '-ac','2','-i','pipe:0','-b:a','160k','-metadata','artist=AI in Space',
           '-metadata','album=Orbital Radio','-metadata','title='+song['title'],
           '-metadata','genre='+song['genre'],'-metadata','track='+str(index+1),str(OUT/(name+'.mp3'))]
    subprocess.run(cmd, input=audio.tobytes(), check=True)
    levels = [float(np.mean(a*a)**.5) for a in np.array_split(audio,80)]
    meta = {k:song[k] for k in ('title','genre','bpm')}
    meta.update(file=name, seconds=round(len(audio)/SR,2),
                peaks=[round(100*(x/max(levels))**2.4) for x in levels])
    (OUT/(name+'.json')).write_text(json.dumps(meta)+'\n')
    print(name,meta['seconds'],'seconds',audio.min(),audio.max(),flush=True)


if __name__=='__main__':
    OUT.mkdir(exist_ok=True)
    for index in map(int,sys.argv[1:] or range(len(SONGS))):
        render(index)

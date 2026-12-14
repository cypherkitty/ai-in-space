"""Offline stereo instruments. All voices and percussion start as oscillators or noise."""
from functools import lru_cache
import numpy as np
from numpy import pi, sin, exp
from scipy.signal import butter, sosfilt, oaconvolve

SR = 44100
TAU = 2 * pi


def clock(seconds):
    return np.arange(round(SR * seconds)) / SR


def filt(x, hz, kind='lowpass', order=2):
    return sosfilt(butter(order, hz, kind, fs=SR, output='sos'), x, axis=0)


def stereo(x, y=None):
    return np.column_stack((x, x if y is None else y)).astype('f')


def pan(x, p):
    return x * np.sqrt([1-p, 1+p]).astype('f')


def envelope(t, attack, gate, tail):
    return np.minimum(t / attack, 1) * np.maximum(1 - np.maximum(t-gate, 0) / tail, 0)**3


def saw(p):
    return 2 * ((p + .5) % 1) - 1


def stack(phase, spread, width, offset=0):
    result = 0
    for i in range(-3, 4):
        v = saw(phase * 2**(i*spread/3600) + ((i*i*.17 + i*.38 + offset) % 1))
        result += pan(stereo(v), width*i/3)
    return result / 2.8


@lru_cache(maxsize=320)
def note(voice, pitch, gate):
    tail = {'strings': 1.45, 'keys': 1.1, 'piano': .56, 'glass': .72,
            'choir': .27, 'pulse': .32, 'lead': .24}.get(voice, .085)
    t = clock(gate+tail)
    freq = 440 * 2**((pitch-69)/12)
    p = freq*t
    attack = .002
    if voice in ('sub', 'slap', 'bounce', 'motor', 'reese'):
        p += freq * .004 * (1-exp(-t*210))
        base = sin(TAU*p)
        if voice == 'reese':
            wide = stack(p*2, 31, .68)
            growl = filt(wide, 950)*(.62+.35*sin(TAU*2.85*t))[:,None]
            x = stereo(base*.84) + growl*.53
        elif voice == 'slap':
            fm = sin(TAU*p + (2.7*exp(-t*18)+.28)*sin(TAU*p*2))
            x = stereo((.65*fm+.62*base+.25*sin(4*pi*p))*exp(-t*2)
                       +.22*saw(4*p)*exp(-t*36))
        elif voice == 'sub':
            x = stereo(base + .25*sin(TAU*p*2))
        else:
            a = filt(saw(p+.48) + .62*saw(2.01*p) + .44*saw(.994*p), 1800)
            bright = exp(-t*(14 if voice == 'motor' else 7))
            x = stereo(base*.88 - .34*(bright*a + (1-bright)*filt(a, 310)))
        x = np.tanh(x*1.3)*.87
    elif voice in ('keys', 'glass', 'piano'):
        if voice == 'piano':
            def string(u):
                return sum(level * sin(TAU*u*n*(1+.00009*n*n))*exp(-t*(n*.88+1.7))
                           for n,level in enumerate([0,.72,.51,.19,.27,.14,.13,.05,.08,.05,.04,.04,.02]) if n)
            x = stereo(string(p*1.0019), string(p*.9981))*.57 + stereo(string(p))*.55
            x += stereo(.1*saw(p*6)*exp(-t*70))
        else:
            ratio = 3.5 if voice == 'glass' else 1
            mod = (.31+2.1*exp(-t*10))*sin(TAU*ratio*p)
            tone = .66*sin(TAU*p + mod) + .25*sin(TAU*2*p) + .12*sin(TAU*7.012*p)*exp(-t*8)
            x = stereo(tone + .26*sin(TAU*1.004*p), tone+.26*sin(TAU*.996*p))
            x *= exp(-t*(4.8 if voice == 'glass' else 1.55))[:,None]
    elif voice in ('ah', 'choir'):
        attack = .025
        v = p - freq*.0048*(1-exp(-t*38)) + .14*sin(TAU*5.6*t)*np.minimum(t*4,1)
        src = stack(v, 14, .75) + stereo(.7*saw(v))
        x = sum(g*filt(src, [lo,hi], 'bandpass') for lo,hi,g in
                [(570,930,1.1),(1040,1330,.74),(2200,2800,.44),(3100,3600,.17)])
        x += stereo(.28*sin(TAU*v))
        x = np.tanh(x*1.5)
    elif voice == 'pick':
        x = stereo(saw(p) - saw(p+.18+.065*sin(23*t)), saw(p*1.003)-saw(p*1.003+.26))
        x = filt(x,[360,3900],'bandpass') * exp(-t*10)[:,None]
    else:
        attack = {'strings': .19, 'lead': .009, 'pulse': .004}.get(voice,.003)
        p += .074*sin(TAU*5.4*t)*np.minimum(1,t*3)
        if voice == 'lead':
            p -= freq*.002*(1-exp(-t*80))
        x = stack(p, 22 if voice=='strings' else 15, .92)
        if voice == 'pulse':
            x = .6*x + stereo(.57*(saw(p)-saw(p+.36+.08*sin(t*17))))
        if voice in ('lead','rave'):
            x += .49*stack(2*p, 21, .86, .23)
        x += stereo(.33*sin(TAU*p))
        hz, decay, sustain = {'lead':(6400,9,.45),'strings':(2250,1.7,.24),
                              'rave':(5500,13,.17),'pulse':(4200,10,.18),
                              'pluck':(5300,16,.02)}[voice]
        bright = (sustain+(1-sustain)*exp(-t*decay))[:,None]
        x = filt(x,hz)*bright + filt(x, max(730,freq*1.5))*(1-bright)*.77
        x = np.tanh(1.3*x)
    return (x*envelope(t,attack,gate,tail)[:,None]).astype('f')


@lru_cache(None)
def drum(name, key, variant=0):
    rng = np.random.default_rng(580+variant+key)
    t = clock({'crash':2.9,'open':.42,'hat':.14,'tick':.13}.get(name,.65))
    noise = rng.standard_normal(len(t))
    if name == 'kick':
        hz = [50,55,48,51,56][key]
        phase = hz*t + 1.26*(1-exp(-t*79)) + .27*(1-exp(-t*510))
        body = sin(TAU*phase) * exp(-(t*(7 if key==4 else 5.3))**1.47)
        x = np.tanh(2.25*body + .5*noise*exp(-t*260))*.88
        x += .18*filt(noise,[2800,7800],'bandpass')*exp(-t*94)
    elif name == 'snare':
        tone = sin(TAU*((179+key*11)*t+.58*(1-exp(-t*56))))
        x = .73*tone*exp(-t*24) + filt(noise,[950,11500],'bandpass')*exp(-t*15)*.53
        x += filt(noise,[300,2400],'bandpass')*exp(-t*18)*1.27
        if key==2:
            x += .22*noise*np.maximum(0,1-(t/.28)**9)
        x = np.tanh(x*1.6)
    elif name == 'clap':
        e = sum(exp(-np.maximum(0,t-d)*175)*(t>=d) for d in (0,.009,.017,.026))
        x = filt(noise,[780,6400],'bandpass')*(e+.47*exp(-t*10))
    elif name == 'tom':
        x = sin(TAU*((154-variant*26)*t+1.17*(1-exp(-t*36))))*exp(-t*11)
        x += .16*noise*exp(-t*70)
    else:
        metal = sum(saw(t*f) for f in [449,619,891,1097,1563,2398])
        bright = filt(.84*noise+.23*metal, [6700,15900],'bandpass')
        rate = {'crash':2.4,'hat':55,'open':10,'tick':81}[name]
        x = (bright + .27*filt(noise,3800,'highpass'))*exp(-t*rate)
        if name=='crash':
            x += .29*filt(noise,1800,'highpass')*exp(-t*3.2)
    x[-300:] *= np.linspace(1,0,300)
    return stereo(x)


def sweep(duration, up):
    t = clock(duration)
    rng = np.random.default_rng(len(t))
    def wind():
        n = rng.standard_normal(len(t))
        u = t/duration if up else 1-t/duration
        return (filt(n, [350,2400],'bandpass')+u**4*filt(n,3500,'highpass')) * u**2
    return stereo(wind(),wind())


def room(x):
    t = clock(2.2)
    rng = np.random.default_rng(42)
    def echo(channel):
        ir = filt(rng.standard_normal(len(t)), [360,6800], 'bandpass')
        ir *= exp(-t*3.55)*np.minimum(1,np.maximum(0,t-.018)*90)
        ir /= np.linalg.norm(ir)
        return oaconvolve(channel,ir.astype('f'))[:len(channel)]
    return stereo(echo(x[:,0]),echo(x[:,1]))

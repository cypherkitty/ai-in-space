<script lang="ts">
  import type { Stage } from '../plan';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let line='', response='';
  function exec(value:string) {
    const name=value.trim().toLowerCase();
    line=''; response='';
    if(name==='read') c.read();
    else if(name==='scan') c.lab();
    else if(name==='play') c.sound();
    else response=name==='info'?s.intro:(ru?'Команды':'Commands')+' — read, scan, play, info';
  }
  function run(e:SubmitEvent){e.preventDefault();exec(line)}
</script>

<div class="work notebook square" class:alt={p.alt}>
  <header><b>AI_IN_SPACE<span>.sh</span></b>{@render c.tools()}</header>
  <div class="editor">
    <div class="gutter" aria-hidden="true">{#each Array(16) as _,i}<span>{i+1}</span>{/each}</div>
    <div class="code">
      <div class="note">// {d.kicker} · {p.code}</div>
      {@render c.heading()}
      <p>{d.summary}</p>
    </div>
    <div class="preview">{@render c.image()}<div class="micro">./{p.code}.raw</div></div>
  </div>
  <form onsubmit={run}>
    <div class="commands">{#each ['read','scan','play','info'] as cmd}<button type="button" onclick={()=>exec(cmd)}>{cmd} ↵</button>{/each}</div>
    <div role="status">{response}</div>
    <label>~/orbit $ <input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label={ru?'Команда':'Command'} bind:value={line} placeholder={ru?'Введите команду':'Type a command'}/><button>↵</button></label>
  </form>
</div>

<style>
  .notebook {font:clamp(15px,1.28vw,24px) var(--mono);--face:var(--mono);--weight:480;--leading:1.1;--size:7vw;--tool-font:14px var(--mono)}
  header,.editor,label,.commands {display:flex;align-items:center;gap:2vw}
  header {justify-content:space-between;padding:3svh 0;border-bottom:1px solid}
  b {font-size:1.4em}
  b span,.note {color:var(--spot)}
  .editor {flex:1;padding-block:4svh}
  .gutter {display:grid;text-align:right;opacity:.55;font-size:12px;gap:1.3svh}
  .code {flex:1;min-width:0;padding-left:3vw}
  .note {margin-bottom:3svh}
  .code p {margin-top:4svh}
  .preview {width:30%;display:grid;gap:10px}
  .preview :global(img) {aspect-ratio:1;filter:grayscale(1);mix-blend-mode:multiply}
  .alt .preview {width:20%;order:-1}
  form {border-top:1px solid;padding:2.5svh 0;display:grid;gap:14px}
  .commands {gap:20px;flex-wrap:wrap}
  .commands button {border-bottom:1px solid}
  label {background:var(--ink);color:var(--paper);padding:16px}
  input {font:inherit;background:none;color:inherit;flex:1;min-width:0;border:0}
  input::placeholder {color:inherit;opacity:.75}
  @media(max-width:850px),(max-aspect-ratio:1/1){.notebook {font-size:14px;--size:11vw}.editor {flex-direction:column;justify-content:center;gap:20px}.gutter,.preview .micro {display:none}.code {flex:none;width:100%;padding:0}.notebook .preview {width:100%;order:-1}.preview :global(img){height:22svh;aspect-ratio:auto}b {font-size:12px}.commands {gap:12px}}
</style>

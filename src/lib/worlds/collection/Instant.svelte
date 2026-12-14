<script lang="ts">
  import type { Stage } from '../plan';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let n=0;
</script>

<div class="work film" class:alt={p.alt} class:serif={p.alt}>
  {@render c.mast('✺',ru?'Фотолаборатория':'Photo lab')}
  <div class="halves">
    {@render c.lead()}
    <div class="prints">
      <button aria-label={ru?'Следующий отпечаток':'Next print'} onclick={()=>n=(n+1)%3}>
        {#each [2,1,0] as i}
          {@const id=(n+i)%3}
          <span class="sheet" style:--turn={[-5,7,-13][i]+'deg'} style:--layer={i}>
            <span class="crop" style:--scale={1+id*.57} style:filter={['none','grayscale(1)','sepia(.8)'][id]}>{@render c.image()}</span>
            <span class="scribble">{c.caption} · 0{id+1}</span>
          </span>
        {/each}
      </button>
      <div>{ru?'Сменить снимок':'Turn print'} ⤴</div>
    </div>
  </div>
</div>

<style>
  .film {background:radial-gradient(ellipse at 30% 20%,#ffffff8a,transparent),var(--paper);--mark:var(--ink)}
  .prints {position:relative;display:grid;justify-items:center;gap:4.5svh}
  .prints button {width:min(79%,46svh);aspect-ratio:.87;position:relative}
  .sheet {position:absolute;inset:0;background:#fffdf5;box-shadow:0 2px 5px #1f100f26,2px 14px 32px #1f100f29;padding:6% 6% 0;rotate:var(--turn);transition:rotate .46s;translate:calc(var(--layer) * 3%)}
  .sheet:last-child {translate:-5%}
  .prints button:hover {opacity:1}
  .prints button:hover .sheet:last-child {rotate:0deg}
  .crop {width:100%;aspect-ratio:1;display:block;overflow:hidden}
  .crop :global(img) {scale:var(--scale);transform-origin:var(--pos);transition:scale .52s}
  .scribble,.prints div {font:600 clamp(22px,2.1vw,50px) var(--hand)}
  .scribble {display:block;margin-top:3%}
  @media(max-width:850px),(max-aspect-ratio:1/1){.prints button {width:min(54vw,26svh)}.scribble {font-size:16px}.prints {margin-top:16px;gap:2svh}.prints div {font-size:18px}}
</style>

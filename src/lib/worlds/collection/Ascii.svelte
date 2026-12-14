<script lang="ts">
  import type { Stage } from '../plan';
  import { onMount } from 'svelte';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let cols=140, field='', img:HTMLImageElement;
  function render(n:number){
    if(!img?.naturalWidth || !img.clientWidth || !img.clientHeight) return;
    const chars=' .:;=+*#%@', rows=Math.max(1,Math.ceil(n*.65*img.clientHeight/img.clientWidth));
    const canvas=document.createElement('canvas');
    canvas.width=n;canvas.height=rows;
    const ctx=canvas.getContext('2d');
    if(!ctx)return;
    const ratio=Math.max(img.clientWidth/img.naturalWidth,img.clientHeight/img.naturalHeight);
    const w=img.clientWidth/ratio, h=img.clientHeight/ratio;
    ctx.drawImage(img,(img.naturalWidth-w)*p.x/100,(img.naturalHeight-h)*p.y/100,w,h,0,0,n,rows);
    const pixels=ctx.getImageData(0,0,n,rows).data;
    let out='';
    for(let i=0;i<n*rows;i++){
      const v=(pixels[i*4]+pixels[i*4+1]*2+pixels[i*4+2])/1024;
      out+=chars[Math.floor(Math.sqrt(v)*10)]+(i%n===n-1?'\n':'');
    }
    field=out;
  }
  $: render(cols);
  onMount(()=>{const r=new ResizeObserver(()=>render(cols));r.observe(img);return ()=>r.disconnect()});
</script>

<div class="work matrix square" class:alt={p.alt}>
  {@render c.mast('⣾',ru?'Матрица символов':'Character matrix')}
  <div class="screen">
    <pre aria-hidden="true" style:font-size={92/cols/.6+'vw'}>{field}</pre>
    <img src={d.scene} alt={c.caption} bind:this={img} onload={()=>render(cols)}/>
    <label class="micro">{ru?'Столбцы':'Columns'} <input type="range" min="64" max="220" step="4" bind:value={cols}/>{cols}</label>
  </div>
  <footer>{@render c.heading()}<div><p>{d.summary}</p>{@render c.link()}</div></footer>
</div>

<style>
  .matrix {--face:var(--mono);--weight:440;--track:-.08em;--size:8vw}
  .screen {flex:1;position:relative;overflow:hidden;min-height:42svh;border-block:1px solid}
  pre,img {position:absolute;inset:0;margin:0;width:100%;height:100%}
  pre {white-space:pre;line-height:.93;font-family:var(--mono);opacity:.96}
  img {object-fit:cover;object-position:var(--pos);opacity:.13;mix-blend-mode:luminosity;transition:opacity .5s}
  .screen:hover img {opacity:.5}
  label {position:absolute;bottom:0;right:0;display:flex;align-items:center;gap:13px;padding:16px;background:var(--paper)}
  footer {display:grid;grid-template-columns:56% 38%;gap:6%;align-items:end;padding:4svh 0}
  footer p {margin-bottom:13px}
  .alt footer {order:-1}
  .alt :global(.mast){order:-2}
  @media(max-width:850px),(max-aspect-ratio:1/1){footer {display:block}.matrix {--size:11vw}footer p {margin:18px 0}}
</style>

<script lang="ts">
  import type { Stage } from '../plan';
  export let c: Stage;
  $: ({plan:p, d, ru, story:s}=c);
  let tilt=c.plan.alt?7:-9;
</script>

<div class="work gallery serif" class:alt={p.alt}>
  {@render c.mast('❋',ru?'Кинетика':'Kinetic sculpture')}
  <div class="sculpture">
    <svg viewBox="0 0 900 370" role="img" aria-label={c.caption}>
      <defs><clipPath id="orb"><circle r="81"/></clipPath></defs>
      <g stroke="currentColor" stroke-width="2" fill="none">
        <path d="M450 -20V70"/>
        <g transform={'rotate('+tilt+' 450 70)'}>
          <path d="M160 70H760M450 70 310 130H130"/>
          <g transform={'translate(213 70) rotate('+(-tilt)+')'}>
            <path d="M0 0V90"/><circle cy="122" r="46" fill="#cc532f" stroke="none"/>
          </g>
          <g transform={'translate(760 70) rotate('+(-tilt)+')'}>
            <path d="M0 0v86"/><ellipse cy="108" rx="75" ry="37" fill="#dda536" stroke="none" transform="rotate(-20 0 108)"/>
          </g>
          <g transform={'translate(538 70) rotate('+(-tilt)+')'}>
            <path d="M0 0v70M-173 70h280m-280 0v72m280-72v86"/>
            <circle cx="107" cy="169" r="28" fill="#214181" stroke="none"/>
            <image href={d.scene} x="-100" y="-100" width="200" height="200" transform="translate(-173 160)" clip-path="url(#orb)" preserveAspectRatio="xMidYMid slice"/>
          </g>
          <circle cx="450" cy="70" r="8" fill="currentColor"/>
        </g>
      </g>
    </svg>
    <label class="micro">{ru?'Баланс':'Balance'}<input type="range" min="-12" max="12" bind:value={tilt}/></label>
  </div>
  <footer>{@render c.heading()}<div><p>{d.summary}</p>{@render c.link()}</div></footer>
</div>

<style>
  .gallery {--mark:var(--ink);--size:min(8vw,13svh)}
  .sculpture {flex:1;position:relative;text-align:center;border-top:1px solid}
  svg {width:100%;height:42svh;overflow:visible}
  label {display:grid;gap:12px;position:absolute;right:0;bottom:12%;text-align:right}
  footer {display:grid;align-items:end;grid-template-columns:60% 34%;gap:6%;padding:3svh 0 5svh}
  footer p {margin-bottom:18px}
  .alt footer {text-align:center;display:block;width:80%;margin:auto;--size:min(8vw,11svh)}
  .alt :global(h1 span),.alt p {margin:auto}
  .alt p {margin-top:20px}
  @media(max-width:850px),(max-aspect-ratio:1/1){.sculpture {display:grid;place-items:center;align-content:center}svg {height:auto;scale:1.17}label {position:static;display:flex;margin-top:16px}.gallery footer {display:block;width:100%}footer p {margin-top:18px}}
</style>

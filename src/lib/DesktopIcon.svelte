<script lang="ts">
  export let index: number;
</script>

<svg viewBox="0 0 28 26" width="54" height="50" aria-hidden="true" shape-rendering="crispEdges" stroke="#161523" stroke-width="1">
  {#if index === 0}
    <path fill="#eda24c" d="M2 22V3h9l3 3h11v16Z"/>
    <path fill="white" d="M4 10V8h19v4H4Z"/>
    <path fill="#ffdc6b" d="M2 22l3-12h22l-3 12Z"/>
    <path stroke="#fff8bc" d="M4 20l2-9h19"/>
  {:else if index === 1}
    <path fill="#bbbcbc" d="M7 24v-3h3v-4h8v4h3v3Z"/>
    <path fill="#eee9dc" d="M2 2h24v17H2Z"/>
    <path fill="#112a52" d="M5 4h18v12H5Z"/>
    <path stroke="#62fecd" fill="none" d="M6 11h3l2-3 3 6 3-8 2 5h3"/>
    <path stroke="#204ddd" d="M20 17.5h3"/>
  {:else}
    <path fill="#f5f1db" d="M2 5h24v16H2Z"/>
    <path fill="#d4dedb" d="M2 21l12-9 12 9Z"/>
    <path fill="white" d="M2 5l12 10 12-10Z"/>
    <path fill="#ff6649" d="M12 13h4v4h-4Z"/>
  {/if}
</svg>

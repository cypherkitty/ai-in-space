<script lang="ts">
  const paths = {
    link: 'M9 15l6-6m-4-2 3-3a4.25 4.25 0 0 1 6 6l-3 3m-4 4-3 3a4.25 4.25 0 0 1-6-6l3-3',
    refresh: 'M20 10a8 8 0 1 0-1 6M20 4v6h-6',
    scan: 'M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M3 12h18',
    expand: 'M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6',
    arrow: 'M3 12h18m-8-8 8 8-8 8',
    shuffle: 'M3 6h2c5 0 8 12 13 12h3m-3-3 3 3-3 3M3 18h2c2 0 3.5-1.7 5-4m4-5c1.5-2 2.5-3 4-3h3m-3-3 3 3-3 3',
    globe: 'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M2 12h20M12 2C6 7 6 17 12 22 18 17 18 7 12 2Z',
    down: 'm6 9 6 6 6-6',
    grid: 'M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z',
    sound: 'M3 10v4M7 7v10M11 3v18M15 8v8M19 5v14M23 10v4',
    list: 'M3 5h18M3 12h18M3 19h11',
    skip: 'M5 4l12 8-12 8zM19 4v16',
    menu: 'M2 8h20M2 16h20',
    close: 'M4 4l16 16M20 4 4 20',
    plus: 'M3 12h18M12 3v18'
  };
  export let name: keyof typeof paths;
  export let size = 20;
  export let rotate = 0;
</script>
<svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" style:transform={'rotate(' + rotate + 'deg)'}>
  <path d={paths[name]} />
</svg>

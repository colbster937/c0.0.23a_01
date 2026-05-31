window.eaglercraftXOpts = {
  container: 'game_frame'
}

async function start () {
  document.addEventListener('contextmenu', (ev) => ev.preventDefault());
  const wasm = typeof window.WebAssembly?.Suspending !== 'undefined';

  window.eaglercraftXOpts.assetsURI = `game/assets.ep${wasm ? 'w' : 'k'}`;

  const script = document.createElement('script');
  script.src = `game/${wasm ? 'bootstrap' : 'classes'}.js`;
  script.onload = () => main();
  document.head.appendChild(script);
}

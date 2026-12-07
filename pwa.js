'use strict';
const offlineState = document.getElementById('offlineState');
if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone) {
  document.getElementById('installHelp').hidden = true;
}
async function enableOffline() {
  if (!('serviceWorker' in navigator) || !window.isSecureContext) {
    offlineState.textContent = '此瀏覽器環境未支援離線模式';
    return;
  }
  try {
    const registration = await navigator.serviceWorker.register('./sw.js');
    function status() {
      offlineState.textContent = !navigator.onLine ? '離線臨摹中' : '可離線使用';
    }
    function watch(worker) {
      if (!worker) return;
      worker.addEventListener('statechange', () => {
        if (worker.state === 'redundant' && !registration.active) offlineState.textContent = '範本下載未完成，請連線後重新開啟';
      });
    }
    watch(registration.installing);
    registration.addEventListener('updatefound', () => watch(registration.installing));
    await navigator.serviceWorker.ready;
    status();
    window.addEventListener('online',status);
    window.addEventListener('offline',status);
  } catch {
    offlineState.textContent = '離線準備失敗，請連線後重新開啟';
  }
}
enableOffline();

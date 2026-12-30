// Only for the online demo: first the service worker that plays the API, then the app.
async function start() {
  try {
    await navigator.serviceWorker.register('worker.js');
    const { active } = await navigator.serviceWorker.ready;
    if (!navigator.serviceWorker.controller) {
      // The first visit, or a reload with Ctrl+F5: ask the worker to take over this page.
      await new Promise((done) => {
        navigator.serviceWorker.addEventListener('controllerchange', done, { once: true });
        active?.postMessage('claim');
        setTimeout(done, 4000);
      });
    }
  } catch (error) {
    console.warn('No service worker: the demo has no API in this browser.', error);
  }
  await import('./demo-app');
}
void start();

// Only for the online demo: first the service worker that plays the API, then the app.
async function start() {
  try {
    await navigator.serviceWorker.register('worker.js');
    if (!navigator.serviceWorker.controller) {
      await Promise.race([
        new Promise((done) => navigator.serviceWorker.addEventListener('controllerchange', done, { once: true })),
        new Promise((done) => setTimeout(done, 4000)),
      ]);
    }
  } catch (error) {
    console.warn('No service worker: the demo has no API in this browser.', error);
  }
  await import('./main');
}
void start();

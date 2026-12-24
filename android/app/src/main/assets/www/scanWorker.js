/* ==========================================================================
   What's Your Number — Background Scan Web Worker
   Runs client-side Gemini photo discovery & analytics off the main UI thread
   so scans continue smoothly when switching browser tabs or backgrounding.
   ========================================================================== */

importScripts('./browserEngine.js?v=1.7.5');

self.addEventListener('message', async (event) => {
  const data = event.data || {};
  if (data.type !== 'START_SCAN') return;

  const { jobId, usernames, apiKey, cachedPageScans } = data;
  try {
    const engine = self.WhatsYourNumberBrowserEngine;
    if (!engine || typeof engine.scanProfilesInBrowser !== 'function') {
      throw new Error('Browser analytics engine failed to initialize in worker.');
    }

    const analytics = await engine.scanProfilesInBrowser(
      usernames || {},
      apiKey || '',
      (phase) => {
        self.postMessage({ type: 'PROGRESS', jobId, phase });
      },
      {
        cachedPageScans: cachedPageScans || null,
        onStage1Checkpoint: (pageScans) => {
          self.postMessage({ type: 'CHECKPOINT', jobId, pageScans });
        }
      }
    );

    self.postMessage({ type: 'COMPLETE', jobId, analytics });
  } catch (err) {
    self.postMessage({
      type: 'ERROR',
      jobId,
      error: err && err.message ? err.message : 'Background worker scan failed.'
    });
  }
});

// OpenClaw Control UI - Background Service Worker

// Extension installed/updated
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === 'install') {
    console.log('OpenClaw Control UI installed');
    // Set default settings
    chrome.storage.local.set({
      serverUrl: 'http://localhost:8080',
      apiKey: ''
    });
  } else if (details.reason === 'update') {
    console.log('OpenClaw Control UI updated');
  }
});

// Handle messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'checkStatus') {
    checkServerStatus(request.serverUrl)
      .then(status => sendResponse({ status }))
      .catch(error => sendResponse({ error: error.message }));
    return true; // Keep message channel open
  }
});

async function checkServerStatus(serverUrl) {
  try {
    const response = await fetch(`${serverUrl}/v1/models`, {
      method: 'GET',
      signal: AbortSignal.timeout(5000)
    });
    return { online: response.ok };
  } catch (error) {
    return { online: false, error: error.message };
  }
}
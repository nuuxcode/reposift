chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (message.type === 'SEARCH_GITHUB') {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs[0];
      if (tab?.id) {
        const url = `https://github.com/search?q=${encodeURIComponent(message.query)}&type=repositories${message.sort ? `&s=${message.sort}&o=${message.order || 'desc'}` : ''}`;
        chrome.tabs.update(tab.id, { url });
        sendResponse({ success: true });
      } else {
        sendResponse({ success: false, error: 'No active tab' });
      }
    });
    return true;
  }

  if (message.type === 'GET_CURRENT_QUERY') {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      const tab = tabs[0];
      const empty = { query: '', type: '', sort: '', order: '' };
      if (!tab?.url) {
        sendResponse(empty);
        return;
      }
      try {
        const url = new URL(tab.url);
        if (url.hostname === 'github.com' && url.pathname === '/search') {
          sendResponse({
            query: url.searchParams.get('q') || '',
            type: url.searchParams.get('type') || '',
            sort: url.searchParams.get('s') || '',
            order: url.searchParams.get('o') || '',
          });
        } else {
          sendResponse(empty);
        }
      } catch {
        sendResponse(empty);
      }
    });
    return true;
  }
});

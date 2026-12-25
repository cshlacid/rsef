// The toolbar button opens and closes the panel on the YouTube page in front.
chrome.action.onClicked.addListener(async tab => {
  try {
    await chrome.tabs.sendMessage(tab.id, 'toggle');
    await chrome.action.setBadgeText({ tabId: tab.id, text: '' });
  } catch { // not YouTube, or a page opened before the extension was added
    await chrome.action.setBadgeText({ tabId: tab.id, text: '!' });
    await chrome.action.setTitle({ tabId: tab.id, title: '유튜브 영상 화면에서 새로고침한 뒤 눌러 주세요' });
  }
});

// 확장앱 백그라운드: 주소창 옆 아이콘을 누르면 웹슬라이드를 새 탭으로 연다.
// 이미 열린 편집 탭이 있으면 그 탭으로 이동한다(탭 권한 없이 확장앱 자신의 페이지만 찾는다).
chrome.action.onClicked.addListener(async () => {
  const url = chrome.runtime.getURL('app.html');
  try {
    if (chrome.runtime.getContexts) {
      const list = await chrome.runtime.getContexts({ contextTypes: ['TAB'] });
      const c = list.find((x) => x.documentUrl && x.documentUrl.startsWith(url) && !x.documentUrl.includes('#audience'));
      if (c && c.tabId >= 0) {
        await chrome.tabs.update(c.tabId, { active: true });
        if (c.windowId >= 0) await chrome.windows.update(c.windowId, { focused: true });
        return;
      }
    }
  } catch (e) { /* 못 찾으면 새 탭으로 연다 */ }
  chrome.tabs.create({ url });
});

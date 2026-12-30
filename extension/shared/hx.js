// 확장앱 전용 샌드박스 페이지: 앱이 보낸 HTML 장표 문서를 받아 그대로 띄운다.
// (확장앱 화면은 인라인 스크립트가 막혀 있어 srcdoc으로는 원본 스크립트가 돌지 않는다)
addEventListener('message', function (e) {
  if (e.source !== parent || !e.data || typeof e.data.hxdoc !== 'string') return;
  document.open();
  document.write(e.data.hxdoc);
  document.close();
});

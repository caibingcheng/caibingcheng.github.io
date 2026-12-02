(function () {
  var nodes = document.querySelectorAll('.mermaid-diagram');
  if (!nodes.length || typeof mermaid === 'undefined') return;

  // 必须走 mermaid 自己的 fontFamily 配置：它会用同一个字体去测量和渲染。
  // 只用 CSS 覆盖的话，测量仍按 trebuchet ms 算宽度，中文/西文都会超出结点框被裁掉。
  var FONT_FAMILY = 'system-ui, -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei UI", "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, "Fira Sans", "Droid Sans", "Helvetica Neue", Helvetica, Arial, sans-serif';

  function renderAll() {
    var dark = document.body.getAttribute('theme') === 'dark';
    mermaid.initialize({
      startOnLoad: false,
      theme: dark ? 'dark' : 'neutral',
      fontFamily: FONT_FAMILY,
      securityLevel: 'loose'
    });
    nodes.forEach(function (node) {
      node.textContent = node.dataset.src;
      mermaid.init(undefined, node);
    });
  }

  nodes.forEach(function (node) {
    node.dataset.src = node.textContent;
  });
  renderAll();

  new MutationObserver(function (mutations) {
    mutations.forEach(function (m) {
      if (m.attributeName === 'theme') renderAll();
    });
  }).observe(document.body, { attributes: true, attributeFilter: ['theme'] });
})();

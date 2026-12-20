const returnLink = document.querySelector('.home-return');
const from = new URLSearchParams(location.search).get('from');
if (returnLink && from === 'home-index') {
  returnLink.href = 'index.html?from=site#home-index';
  returnLink.textContent = '← 返回目录';
} else if (returnLink && from === 'paths') {
  returnLink.href = 'index.html?from=site#paths';
  returnLink.textContent = '← 返回学习路径';
}

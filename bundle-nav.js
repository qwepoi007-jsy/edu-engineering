/* 에듀-엔지니어 리딩랩 묶음 띠
 * 모든 페이지 <body> 바로 뒤에 한 줄:
 *   <script src="/bundle-nav.js" data-site="guide" defer></script>
 * data-site: hub | guide | shelf | readlink | exam | worksheet | people
 * 메뉴를 바꿀 때는 아래 ITEMS만 고칩니다. 스크립트를 못 불러와도 페이지는 그대로 보입니다.
 */
(function () {
  'use strict';
  var HUB = { href: '/hub/', label: '에듀-엔지니어 리딩랩' };
  var ITEMS = [
    { id: 'match',  href: '/#match',           label: '책 고르기' },
    { id: 'shelf',  href: '/shelf/',           label: '공학 서가' },
    { id: 'lib',    href: '/read-link/#lib',   label: '수업 자료' },
    { id: 'data',   href: '/read-link/#s1',    label: '독서 데이터' },
    { id: 'people', href: '/people-library/',  label: '사람책' }
  ];
  var LIB_PAGES = /^#(lib|classroom|tesla|wirephoto|kaist|interview|future|contents|su)\b/;

  var me = document.currentScript;
  var site = (me && me.getAttribute('data-site')) || '';
  if (document.getElementById('ee-band')) return;
  try { if (window.self !== window.top) return; } catch (e) { return; } /* 다른 페이지 안에 끼워 넣었을 때는 띠를 그리지 않음 */

  function currentId() {
    if (site === 'guide') return /^(#(match)?)?$/.test(location.hash) ? 'match' : '';
    if (site === 'shelf') return 'shelf';
    if (site === 'people') return 'people';
    if (site === 'exam' || site === 'worksheet') return 'lib';
    if (site === 'readlink') return LIB_PAGES.test(location.hash) ? 'lib' : 'data';
    return '';
  }

  var css =
    ':host{all:initial;display:block;font-family:Pretendard,"Malgun Gothic","Apple SD Gothic Neo",system-ui,sans-serif;}' +
    '@media print{:host{display:none!important}}' +
    '.bar{display:flex;align-items:center;gap:8px 16px;min-height:40px;padding:0 16px;background:#f3f5f7;border-bottom:1px solid #d5dbe1;color:#1b2e44;font-size:14px;line-height:1.3;box-sizing:border-box}' +
    'a{color:inherit;text-decoration:none;border-radius:4px}' +
    'a:focus-visible,button:focus-visible{outline:3px solid #0a5cff;outline-offset:2px}' +
    '.home{font-weight:700;white-space:nowrap;padding:10px 0}' +
    '.home:hover,.list a:hover{text-decoration:underline;text-underline-offset:3px}' +
    '.list{display:flex;gap:2px 14px;margin:0 0 0 auto;padding:0;list-style:none;flex-wrap:wrap}' +
    '.list a{display:inline-block;padding:10px 2px;color:#33465c}' +
    '.list a[aria-current="page"]{color:#1b2e44;font-weight:700;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:5px}' +
    '.toggle{display:none;margin-left:auto;font:inherit;font-size:14px;color:#1b2e44;background:none;border:1px solid #b8c2cc;border-radius:6px;padding:6px 10px;cursor:pointer}' +
    '.extra{display:none}' +
    '@media (max-width:720px){' +
      '.toggle{display:inline-block}' +
      '.list{display:none}' +
      '.bar.open{flex-wrap:wrap}' +
      '.bar.open .list{display:flex;flex-direction:column;width:100%;margin:0;padding:0 0 8px}' +
      '.bar.open .list a{display:block;padding:10px 4px;border-top:1px solid #e1e6eb}' +
      '.bar.open .extra{display:block}' +
    '}';

  function build() {
    var host = document.createElement('div');
    host.id = 'ee-band';
    var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    var cur = currentId();
    var html = '<style>' + css + '</style>' +
      '<nav class="bar" aria-label="에듀-엔지니어 리딩랩 묶음 메뉴">' +
      '<a class="home" href="' + HUB.href + '"' + (site === 'hub' ? ' aria-current="page"' : '') + '>' + HUB.label + '</a>' +
      '<button class="toggle" type="button" aria-expanded="false" aria-controls="ee-list">전체 보기 ▾</button>' +
      '<ul class="list" id="ee-list">';
    ITEMS.forEach(function (it) {
      html += '<li><a href="' + it.href + '" data-id="' + it.id + '"' + (it.id === cur ? ' aria-current="page"' : '') + '>' + it.label + '</a></li>';
    });
    html += '<li class="extra"><a href="' + HUB.href + '">리딩랩 전체 안내</a></li></ul></nav>';
    root.innerHTML = html;

    var bar = root.querySelector('.bar'), btn = root.querySelector('.toggle');
    btn.addEventListener('click', function () {
      var open = bar.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? '닫기 ▴' : '전체 보기 ▾';
    });
    window.addEventListener('hashchange', function () {
      var c = currentId();
      root.querySelectorAll('.list a[data-id]').forEach(function (a) {
        if (a.getAttribute('data-id') === c) a.setAttribute('aria-current', 'page');
        else a.removeAttribute('aria-current');
      });
    });
    document.body.insertBefore(host, document.body.firstChild);
  }

  if (document.body) build();
  else document.addEventListener('DOMContentLoaded', build);
})();

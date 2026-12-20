/* 에듀-엔지니어 리딩랩 묶음 띠 (v2: 사이트 번호·색 체계)
 * 모든 페이지 <body> 바로 뒤에 한 줄:
 *   <script src="/bundle-nav.js" data-site="guide" defer></script>
 * data-site: hub | guide | readlink | exam | worksheet | people | shelf
 * 사이트 이름·색·주소를 바꿀 때는 아래 SITES만 고칩니다. 허브(/hub/)도 같은 색을 씁니다.
 * 스크립트를 못 불러와도 페이지는 그대로 보입니다. 인쇄할 때는 띠가 숨겨집니다.
 */
(function () {
  'use strict';
  var SITES = [
    { id: 'guide',     no: '1', name: '기술공학 독서 안내',   short: '독서 안내', href: '/',                   color: '#2f8f4e', desc: '책 고르기 · 책 찾기 · 읽고 쓰기 · 탐구 · 수업 자료' },
    { id: 'readlink',  no: '2', name: 'READ:LINK',           short: 'READ:LINK', href: '/read-link/',          color: '#d9711a', desc: '5년 독서 데이터 · 수업·평가 사례 · 자료실' },
    { id: 'exam',      no: '3', name: '공학개론 문제 복습',   short: '공학개론',  href: '/read-link/exam',      color: '#24406b', desc: '1회고사 문항 · 아두이노 시뮬레이터' },
    { id: 'worksheet', no: '4', name: '『침묵의 봄』 활동지', short: '활동지',    href: '/read-link/worksheet', color: '#1a8494', desc: '100분 수업용 A4 인쇄 활동지' },
    { id: 'people',    no: '5', name: '사람책 도서관',        short: '사람책',    href: '/people-library/',     color: '#7a4fb3', desc: '공동체 교사 7명의 사람책' },
    { id: 'shelf',     no: '6', name: '공학 서가',            short: '공학 서가', href: '/shelf/',              color: '#5b7f22', desc: '선배들이 읽은 공학 책 73권 · 키워드 · 질문' }
  ];
  var HUB = { href: '/hub/', name: '에듀-엔지니어 리딩랩', color: '#1b2e44' };

  var me = document.currentScript;
  var site = (me && me.getAttribute('data-site')) || '';
  if (document.getElementById('ee-band')) return;
  try { if (window.self !== window.top) return; } catch (e) { return; } /* 다른 페이지 안에 끼워 넣었을 때는 그리지 않음 */

  var cur = null;
  SITES.forEach(function (s) { if (s.id === site) cur = s; });
  var accent = cur ? cur.color : HUB.color;

  var css =
    ':host{all:initial;display:block;font-family:Pretendard,"Malgun Gothic","Apple SD Gothic Neo",system-ui,sans-serif;}' +
    '@media print{:host{display:none!important}}' +
    '*{box-sizing:border-box}' +
    '.bar{display:flex;align-items:center;gap:10px;min-height:48px;padding:0 14px;background:#fff;border-bottom:1px solid #dde3ea;border-top:4px solid ' + accent + ';color:#1b2e44;font-size:14px;line-height:1.3}' +
    'a{color:inherit;text-decoration:none}' +
    'a:focus-visible,button:focus-visible{outline:3px solid #0a5cff;outline-offset:2px;border-radius:6px}' +
    '.home{display:flex;align-items:center;gap:8px;font-weight:800;white-space:nowrap;padding:8px 2px}' +
    '.logo{display:inline-grid;place-items:center;width:26px;height:26px;border-radius:7px;background:#1b2e44;color:#fff;font-size:12px;font-weight:800;letter-spacing:-.02em}' +
    '.here{display:flex;align-items:center;gap:6px;white-space:nowrap;font-weight:700;padding:5px 12px 5px 6px;border-radius:999px;background:' + accent + '1a;color:' + accent + '}' +
    '.sep{color:#9aa7b4}' +
    '.no{display:inline-grid;place-items:center;width:20px;height:20px;border-radius:50%;color:#fff;font-size:12px;font-weight:800;flex:none}' +
    '.sites{display:flex;align-items:center;gap:2px;margin:0 0 0 auto;padding:0;list-style:none}' +
    '.sites a{display:flex;align-items:center;gap:6px;padding:7px 9px;border-radius:8px;color:#3a4c60;white-space:nowrap}' +
    '.sites a:hover{background:#f1f4f7;color:#1b2e44}' +
    '.sites a[aria-current="page"]{background:#f1f4f7;color:#1b2e44;font-weight:700}' +
    '.toggle{display:none;margin-left:auto;align-items:center;font:inherit;font-size:14px;font-weight:600;color:#1b2e44;background:#f1f4f7;border:0;border-radius:8px;padding:8px 12px;cursor:pointer;white-space:nowrap}' +
    '.panel{display:none;background:#fff;border-bottom:1px solid #dde3ea;padding:4px 14px 12px;box-shadow:0 8px 16px rgba(27,46,68,.08)}' +
    '.panel a{display:flex;gap:10px;align-items:flex-start;padding:10px 4px;border-top:1px solid #eef1f4}' +
    '.panel a:first-child{border-top:0}' +
    '.panel b{display:block;font-size:15px}' +
    '.panel small{display:block;color:#5a6b7d;font-size:12.5px;margin-top:2px}' +
    '.panel .hubrow .no{background:#1b2e44}' +
    '@media (max-width:1180px){.sites .lbl{display:none}.sites a{padding:7px 6px}}' +
    '@media (max-width:760px){.sites{display:none}.toggle{display:flex}.home .txt{display:none}.here .nm{max-width:42vw;overflow:hidden;text-overflow:ellipsis}.panel.open{display:block}}';

  function noBadge(s) { return '<span class="no" style="background:' + s.color + '">' + s.no + '</span>'; }

  function build() {
    var host = document.createElement('div');
    host.id = 'ee-band';
    var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;
    var html = '<style>' + css + '</style>' +
      '<nav class="bar" aria-label="에듀-엔지니어 리딩랩 사이트 묶음">' +
      '<a class="home" href="' + HUB.href + '"' + (site === 'hub' ? ' aria-current="page"' : '') + ' title="리딩랩 전체 지도">' +
      '<span class="logo" aria-hidden="true">RL</span><span class="txt">' + HUB.name + '</span></a>';
    if (cur) html += '<span class="sep" aria-hidden="true">›</span><span class="here">' + noBadge(cur) + '<span class="nm">' + cur.name + '</span></span>';
    html += '<ul class="sites">';
    SITES.forEach(function (s) {
      html += '<li><a href="' + s.href + '" title="' + s.no + '. ' + s.name + '" aria-label="' + s.no + '. ' + s.name + '"' + (s === cur ? ' aria-current="page"' : '') + '>' + noBadge(s) + '<span class="lbl">' + s.short + '</span></a></li>';
    });
    html += '</ul><button class="toggle" type="button" aria-expanded="false" aria-controls="ee-panel">전체 지도 ▾</button></nav>' +
      '<div class="panel" id="ee-panel"><a class="hubrow" href="' + HUB.href + '"><span class="no">⌂</span><span><b>리딩랩 전체 지도</b><small>학생 · 선생님 · 공동체 입구와 여섯 사이트</small></span></a>';
    SITES.forEach(function (s) {
      html += '<a href="' + s.href + '"' + (s === cur ? ' aria-current="page"' : '') + '>' + noBadge(s) + '<span><b>' + s.no + '. ' + s.name + '</b><small>' + s.desc + '</small></span></a>';
    });
    html += '</div>';
    root.innerHTML = html;

    var panel = root.querySelector('.panel'), btn = root.querySelector('.toggle');
    btn.addEventListener('click', function () {
      var open = panel.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? '닫기 ▴' : '전체 지도 ▾';
    });
    document.body.insertBefore(host, document.body.firstChild);
  }

  if (document.body) build();
  else document.addEventListener('DOMContentLoaded', build);
})();

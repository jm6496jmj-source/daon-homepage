/* 홈페이지를 그려 주는 파일입니다. 내용은 content.js 에서 바꾸세요. (이 파일은 고치지 않아도 됩니다) */

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const S = SITE;

/* 선 그림 아이콘 (24칸 기준) */
const ICONS = {
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/>',
  sprout: '<path d="M12 21v-8"/><path d="M12 13c0-4-3-6.5-8-6 0 4 3 6.5 8 6z" fill="currentColor" fill-opacity=".18"/><path d="M12 14.5c0-3.5 2.5-6 7.5-5.5 0 3.5-2.5 6-7.5 5.5z" fill="currentColor" fill-opacity=".18"/>',
  leaf: '<path d="M5 19c0-8 5-13.5 15-14 0 9-5.5 14-13 14z" fill="currentColor" fill-opacity=".18"/><path d="M5 19c3-4 6-7 10-9.5"/>',
  heart: '<path d="M12 20s-8-4.8-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15.2 12 20 12 20z" fill="currentColor" fill-opacity=".18"/>',
  camera: '<path d="M4 8h3.5L9 5.5h6L16.5 8H20v11H4z" fill="currentColor" fill-opacity=".12"/><circle cx="12" cy="13.5" r="3.5"/>',
  calendar: '<rect x="4" y="5.5" width="16" height="14.5" rx="2.5" fill="currentColor" fill-opacity=".12"/><path d="M4 10.5h16M8.5 3.5v4M15.5 3.5v4M8.5 14.5h2M13.5 14.5h2"/>',
  megaphone: '<path d="M4 10v4h3l8 4V6L7 10z" fill="currentColor" fill-opacity=".15"/><path d="M18 9.5c1.5 1.5 1.5 3.5 0 5M7 14l1.5 5"/>',
  doc: '<path d="M6 3.5h8l4 4v13H6z" fill="currentColor" fill-opacity=".12"/><path d="M14 3.5v4h4M9 12h6M9 15.5h6"/>',
  pin: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z" fill="currentColor" fill-opacity=".15"/><circle cx="12" cy="10" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="8.5" fill="currentColor" fill-opacity=".12"/><path d="M12 7.5V12l3 2"/>',
  book: '<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z" fill="currentColor" fill-opacity=".12"/><path d="M12 6.5v13"/>',
  people: '<circle cx="9" cy="8.5" r="3.2" fill="currentColor" fill-opacity=".12"/><path d="M3 19.5c.5-3.5 3-5.5 6-5.5s5.5 2 6 5.5"/><circle cx="16.5" cy="9.5" r="2.6"/><path d="M16 14c2.8 0 4.6 1.8 5 4.8"/>',
  bulb: '<path d="M9 17.5h6M10 20.5h4"/><path d="M12 3.5a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17.5h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3.5z" fill="currentColor" fill-opacity=".15"/>',
  sun: '<circle cx="12" cy="12" r="4" fill="currentColor" fill-opacity=".18"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6 7 7M17 17l1.4 1.4M5.6 18.4 7 17M17 7l1.4-1.4"/>',
  apple: '<path d="M12 8c-2-1.5-6.5-1.2-7 3.5-.4 4 2.3 9 5 9 1 0 1.3-.5 2-.5s1 .5 2 .5c2.7 0 5.4-5 5-9-.5-4.7-5-5-7-3.5z" fill="currentColor" fill-opacity=".15"/><path d="M12 8c0-2 .8-3.6 2.5-4.5"/>',
  meal: '<path d="M7 3.5v6a2 2 0 0 0 2 2v9M9 3.5v5M5 3.5v5a2 2 0 0 0 2 2"/><path d="M17 20.5v-17c-2.2 1-3.5 3.5-3.5 7 0 1.5.8 2.5 2 2.5h1.5"/>',
  bed: '<path d="M3 18.5v-10M3 14.5h18v4M21 14.5v-2a3 3 0 0 0-3-3h-7v5" fill="currentColor" fill-opacity=".12"/><circle cx="7" cy="11.5" r="1.8"/><path d="M15 3.5h3l-3 3h3"/>',
  moon: '<path d="M19 14.5A7.5 7.5 0 0 1 9.5 5a7.5 7.5 0 1 0 9.5 9.5z" fill="currentColor" fill-opacity=".15"/><path d="M17 4.5v3M15.5 6h3"/>',
  star: '<path d="m12 4 2.4 5 5.4.6-4 3.7 1.1 5.4L12 16l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6z" fill="currentColor" fill-opacity=".15"/>',
  phone: '<path d="M6.5 3.5h3l1.5 4-2 1.5a11 11 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2 2A16 16 0 0 1 4.5 5.5a2 2 0 0 1 2-2z"/>',
};
const icon = (name, size = 24, w = 1.7) => `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.sprout}</svg>`;
// 제목 양옆 작은 나뭇잎
const SPRIG = (flip) => `<svg class="sprig${flip ? " flip" : ""}" viewBox="0 0 40 28" width="34" height="24" aria-hidden="true"><path d="M4 24C14 20 22 14 30 4" fill="none" stroke="#8db36b" stroke-width="1.6" stroke-linecap="round"/><path d="M14 18c-6 1-10-2-11-7 6-1 10 2 11 7z" fill="#a9cc84"/><path d="M22 11c-1-6 2-9 7-10 1 5-2 9-7 10z" fill="#8db36b"/><path d="M21 13c5-3 10-2 13 2-5 3-10 2-13-2z" fill="#b9d797"/></svg>`;

function head(iconTxt, title, text, banner) {
  return `<div class="sec-head reveal">${banner ? `<img class="sec-banner" src="${esc(banner)}" alt="">` : ""}<div class="sec-title">${SPRIG(false)}<h2>${esc(title)}</h2>${SPRIG(true)}</div>${text ? `<p>${esc(text)}</p>` : ""}</div>`;
}

const sections = [];

// 하루 일과 칸 색깔 (진한 색, 연한 바탕) — 반 캐릭터 색과 맞춤
const ROUTINE_COLORS = [
  ["#f06595", "#ffe3ec"], ["#fd7e14", "#fff0e0"], ["#e09f00", "#fff8d6"], ["#40c057", "#e6f8e9"],
  ["#15aabf", "#e0f7fa"], ["#339af0", "#e3f0ff"], ["#9775fa", "#f0ebff"], ["#4c5fd5", "#e5e8fb"],
];

// 맨 위 첫 화면 — 사진 + 이름 + 동그라미 세 개, 아래에 바로가기 단추
const BRANCH = `<svg class="hero-branch" viewBox="0 0 340 280" aria-hidden="true">
  <defs><linearGradient id="lf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c3e09b"/><stop offset="1" stop-color="#7fb25a"/></linearGradient></defs>
  <path d="M-10 18C60 30 120 70 175 128S270 230 330 262" fill="none" stroke="#8a6d4b" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>
  ${[[18,22,-20,1],[40,34,35,.95],[62,30,-35,1],[86,52,40,.9],[104,56,-30,1],[128,82,45,.95],[146,86,-25,.9],[166,112,50,1],[186,128,-15,.92],[206,150,55,.88],[226,170,-10,.95],[250,194,60,.85],[272,214,0,.9],[300,236,65,.8]]
    .map(([x, y, r, o], k) => `<path transform="translate(${x} ${y}) rotate(${r + 20}) scale(${1.05 - k * 0.03})" d="M0 0C10-16 36-18 50 0 36 18 10 16 0 0z" fill="url(#lf)" opacity="${o}"/>`).join("")}
</svg>`;
sections.push({
  id: "top", menu: "홈",
  html: (() => {
    const h = S.hero, color = h.titleColor ? esc(h.titleColor) : "";
    const title = esc(h.title).split("\n").map((l) => (color ? l.replace(color, `<em>${color}</em>`) : l)).join("<br>");
    const quick = (S.quick || []).filter((q) => S[q.go] ? S[q.go].show !== false : true);
    return `<section class="hero2" id="top">
    <div class="hero-photo"><img src="${esc(h.photo)}" alt=""></div>
    ${BRANCH}
    <div class="wrap hero-in">
      <p class="hero-small">${esc(h.small).replace(/\n/g, "<br>")}</p>
      <div class="hero-title"><h1>${title}<svg class="hero-heart" viewBox="0 0 60 40" aria-hidden="true"><path d="M30 34C18 26 10 19 12 11c2-6 10-7 14-1 3-6 12-6 14 1 2 7-5 14-10 23z" fill="none" stroke="#8dbb5f" stroke-width="2.6" stroke-linecap="round"/></svg></h1>
      <svg class="hero-line" viewBox="0 0 200 16" aria-hidden="true"><path d="M3 12C60 2 130 0 197 8" fill="none" stroke="#a6c97e" stroke-width="3" stroke-linecap="round"/></svg></div>
      <div class="hero-values">${(h.values || []).map((v) => `<div class="hv">${icon(v.icon, 40, 1.6)}<span>${esc(v.text).replace(/\n/g, "<br>")}</span></div>`).join("")}</div>
    </div>
    <svg class="hero-wave" viewBox="0 0 1440 140" preserveAspectRatio="none" aria-hidden="true"><path d="M0 70C220 20 420 30 640 62S1100 110 1440 40V140H0z" fill="#e4eed6"/><path d="M0 98C260 58 470 64 700 88S1120 126 1440 80V140H0z" fill="var(--bg)"/></svg>
  </section>
  ${quick.length ? `<div class="wrap"><div class="quick reveal" role="navigation" aria-label="바로가기">${quick.map((q) => `<a href="#${esc(q.go)}" style="--c:${esc(q.color || "var(--main)")}">${icon(q.icon, 44, 1.6)}<span>${esc(q.text)}</span></a>`).join("")}</div></div>` : ""}`;
  })(),
});

if (S.day.show) sections.push({
  id: "day", menu: S.day.title,
  html: `<section class="block" id="day"><div class="wrap">
    ${head("🌱", S.day.title, S.day.text, S.day.banner)}
    <div class="day-photos reveal">${S.day.photos.map((p) => `<img src="${esc(p)}" alt="">`).join("")}</div>
    <div class="badges reveal">${S.day.badges.map((b) => `<span class="badge">${esc(b.icon)} ${esc(b.text)}</span>`).join("")}</div>
  </div></section>`,
});

if (S.about.show) sections.push({
  id: "about", menu: S.about.title,
  html: `<section class="block" id="about"><div class="wrap">
    ${head("🏡", S.about.title, "", S.about.banner)}
    <div class="about">
      <div class="about-photo reveal"><img src="${esc(S.about.photo)}" alt=""></div>
      <div class="reveal">
        <h3>${S.about.headlineColor ? esc(S.about.headline).replace(esc(S.about.headlineColor), `<span class="name-color">${esc(S.about.headlineColor)}</span>`) : esc(S.about.headline)}</h3>
        <div class="greet-card"><p class="greet">${esc(S.about.greeting)}</p>
        <p class="sign">— ${esc(S.about.sign)}</p></div>
        <div class="highlights">${S.about.highlights.map((h) => `<div class="hl" style="--c:${esc(h.color || "var(--main)")};--c-soft:${esc(h.soft || "#fff")}">${h.icon ? `<i>${esc(h.icon)}</i>` : ""}<b>${esc(h.big)}</b><span>${esc(h.small)}</span></div>`).join("")}</div>
      </div>
    </div>
  </div></section>`,
});

if (S.philosophy && S.philosophy.show) sections.push({
  id: "philosophy", menu: S.philosophy.title,
  html: (() => {
    const ph = S.philosophy, lines = String(ph.headline).split("\n");
    const hc = ph.headlineColor ? esc(ph.headlineColor) : "";
    const headline = lines.map((l) => (hc ? esc(l).replace(hc, `<em>${hc}</em>`) : esc(l))).join("<br>");
    return `<section class="block ph2" id="philosophy">
    <div class="wrap">
      ${head("", ph.title, "", ph.banner)}
      <div class="ph2-top reveal">
        ${ph.kids && ph.kids[0] ? `<img class="ph-kid" src="${esc(ph.kids[0])}" alt="">` : ""}
        <div>
          <h3 class="ph2-headline">${headline}</h3>
          <p class="ph2-quote">${icon("leaf", 18, 1.8)}<span>${esc(ph.quote)}</span>${icon("leaf", 18, 1.8)}</p>
        </div>
        ${ph.kids && ph.kids[1] ? `<img class="ph-kid" src="${esc(ph.kids[1])}" alt="">` : ""}
      </div>
      <div class="ph2-board reveal">
        <div class="ph2-center">${ph.centerImage ? `<img src="${esc(ph.centerImage)}" alt="">` : icon("sprout", 54, 1.4)}<b>${esc(ph.center)}</b><svg viewBox="0 0 80 10" width="70" aria-hidden="true"><path d="M3 7C25 1 55 1 77 5" fill="none" stroke="#8dbb5f" stroke-width="2.4" stroke-linecap="round"/></svg></div>
        ${ph.items.map((it, ix) => `<div class="ph2-card ${ix % 2 ? "r" : "l"}" style="--c:${esc(it.color || "var(--main)")};--b:${esc(Array.isArray(it.bg) ? it.bg[0] : it.bg || "#fff")}">
          <h4>${icon(it.icon || "sprout", 34, 1.7)}<span>${esc(it.name)}</span></h4>
          <div class="ph2-keys">${it.keywords.map((k) => `<span>${esc(k)}</span>`).join("")}</div>
          <div class="ph2-aim"><b>${esc(it.aim)}</b><small>${esc(it.sub)}</small></div>
          ${it.deco ? `<span class="ph2-deco" aria-hidden="true">${esc(it.deco)}</span>` : ""}
        </div>`).join("")}
      </div>
    </div>
  </section>`;
  })(),
});

if (S.curriculum && S.curriculum.show) sections.push({
  id: "curriculum", menu: S.curriculum.title,
  html: `<section class="block" id="curriculum"><div class="wrap">
    ${head("📚", S.curriculum.title)}
    <h3 class="ph-headline reveal">${esc(S.curriculum.headline)}</h3>
    <p class="edu-text reveal">${esc(S.curriculum.text)}</p>
    ${S.curriculum.groups.map((g) => `<div class="cu-group reveal" style="--g:${esc(g.color)}">
      <div class="cu-label"><span class="cu-label-icon">${esc(g.icon)}</span><b>${esc(g.name)}</b><small>${esc(g.sub)}</small></div>
      <div class="cu-cards cu-n${g.items.length}">${g.items.map((it) => `<div class="cu-card" style="--c:${esc(it.color)};--c-soft:${esc(it.soft)}">
        <div class="cu-chars">${(it.chars || []).map((c) => `<img src="${esc(c)}" alt="">`).join("")}</div>
        <span class="cu-age">${esc(it.age)}</span>
        <p>${esc(it.text)}</p>
      </div>`).join("")}</div>
    </div>`).join("")}
  </div></section>`,
});

if (S.classes && S.classes.show) sections.push({
  id: "classes", menu: S.classes.title,
  html: `<section class="block" id="classes"><div class="wrap">
    ${head("🧸", S.classes.title, S.classes.text, S.classes.banner)}
    <div class="classes">${S.classes.groups.map((g) => `<div class="cls-group reveal">
      ${g.characters && g.characters.length ? `<div class="cls-chars">${g.characters.map((c) => `<img src="${esc(c)}" alt="${esc(g.characterName || "")}">`).join("")}</div>` : ""}
      <div class="cls-head">${g.characters && g.characters.length ? "" : `<span class="cls-icon">${esc(g.icon)}</span>`}<div><b>${esc(g.age)}</b>${g.characterName ? `<span class="cls-char-name">${esc(g.characterName)}</span>` : ""}${g.text ? `<p>${esc(g.text)}</p>` : ""}</div></div>
      <div class="cls-list">${g.list.map((c) => `<div class="cls"><b>${esc(c.name)}</b><span>교사 ${esc(c.teachers)} · 원아 ${esc(c.kids)}</span></div>`).join("")}</div>
    </div>`).join("")}</div>
  </div></section>`,
});

if (S.music && S.music.show && S.music.tracks.length) sections.push({
  id: "music", menu: "노래",
  html: `<section class="block" id="music"><div class="wrap">
    ${head("🎵", S.music.title, S.music.text)}
    <div class="songs">${S.music.tracks.map((t, i) => `<div class="song reveal" data-i="${i}" style="--c:${esc(t.color || "#f06595")}">
      <button class="song-btn" type="button" aria-label="${esc(t.title)} 재생">▶</button>
      <div class="song-info"><b>${esc(t.title)}</b><span>${esc(t.singer || "")}</span>
        <div class="song-bar"><i></i></div></div>
      <div class="song-notes" aria-hidden="true">♪ ♫</div>
      <audio preload="none" src="${esc(t.file)}"></audio>
    </div>`).join("")}</div>
  </div></section>`,
});

if (S.edu.show) sections.push({
  id: "edu", menu: S.edu.title,
  html: `<section class="block" id="edu"><div class="wrap">
    ${head("🌳", S.edu.title, "", S.edu.banner)}
    <p class="quote reveal">${esc(S.edu.quote)}</p>
    <p class="edu-text reveal">${esc(S.edu.text)}</p>
    <div class="programs">${S.edu.programs.map((p) => `<div class="prog reveal">
      <div class="prog-img">${p.photo ? `<img src="${esc(p.photo)}" alt="">` : esc(p.icon)}</div>
      <div class="prog-body"><h4>${esc(p.icon)} ${esc(p.name)}</h4><p>${esc(p.text)}</p></div>
    </div>`).join("")}</div>
  </div></section>`,
});

if (S.routine.show) sections.push({
  id: "routine", menu: "하루 일과",
  html: (() => {
    const items = S.routine.items, n = items.length;
    // 9개면 위 4개 · 아래 5개처럼 두 줄로 나눠요
    const first = n > 5 ? Math.floor(n / 2) : n;
    const rows = [items.slice(0, first), items.slice(first)].filter((r) => r.length);
    let k = 0;
    const card = (r) => { const i = k++; const tone = i % 2 ? "orange" : "green";
      return `<div class="rt3 ${tone} reveal">
        <div class="rt3-top"><span class="rt3-ic">${icon(r.icon || "sun", 30, 1.6)}</span><span class="rt3-time">${esc(r.time)}</span></div>
        <div class="rt3-pic" aria-hidden="true">${esc(r.pic || "🌱")}</div>
        <b class="rt3-name">${esc(r.name)}</b>
        <p>${esc(r.text).replace(/\n/g, "<br>")}</p>
      </div>`; };
    return `<section class="block" id="routine">${BRANCH.replace('class="hero-branch"', 'class="rt3-branch"').replace(/id="lf"/, 'id="lf2"').replace(/url\(#lf\)/g, "url(#lf2)")}<div class="wrap">
    ${head("", S.routine.title, S.routine.text || "", S.routine.banner)}
    <div class="rt3-board${n % 2 ? " odd" : ""}">${rows.map((row) => `<div class="rt3-row" style="--cols:${row.length}">${row.map(card).join("")}</div>`).join("")}</div>
  </div></section>`;
  })(),
});

if (S.story.show) sections.push({
  id: "story", menu: S.story.title,
  html: `<section class="block" id="story"><div class="wrap">
    ${head("📷", S.story.title, "", S.story.banner)}
    <div class="stories">${S.story.items.map((it) => `<div class="story reveal" data-src="${esc(it.photo)}" data-text="${esc(it.text)}">
      <img src="${esc(it.photo)}" alt="${esc(it.text)}"><p>${esc(it.text)}</p></div>`).join("")}</div>
    ${S.story.moreLink ? `<div class="more"><a class="btn btn-main" href="${esc(S.story.moreLink)}" target="_blank" rel="noopener">${esc(S.story.moreText)} →</a></div>` : ""}
  </div></section>`,
});

if (S.enroll.show) sections.push({
  id: "enroll", menu: S.enroll.title,
  html: `<section class="block" id="enroll"><div class="wrap">
    ${head("🎒", S.enroll.title, "", S.enroll.banner)}
    <div class="enroll">
      <div class="e-card reveal"><h4>보육 시간</h4>
        <div class="hours">${S.enroll.hours.map((h) => `<div><span>${esc(h.name)}</span><b>${esc(h.time)}</b></div>`).join("")}</div>
      </div>
      <div class="e-card reveal"><h4>입소 절차</h4>
        <div class="steps">${S.enroll.steps.map((s) => `<span class="step">${esc(s)}</span>`).join('<span class="arrow">→</span>')}</div>
        <p class="e-note">${esc(S.enroll.note)}</p>
        <div class="call">
          ${S.phone ? `<a class="btn btn-main" href="tel:${esc(S.phone.replace(/[^0-9]/g, ""))}">📞 ${esc(S.phone)}</a>` : ""}
          ${S.links.waitlist ? `<a class="btn btn-ghost" style="border:1px solid var(--line)" href="${esc(S.links.waitlist)}" target="_blank" rel="noopener">입소대기 신청</a>` : ""}
        </div>
      </div>
    </div>
  </div></section>`,
});

if (S.location.show) {
  const q = encodeURIComponent(S.address);
  sections.push({
    id: "location", menu: S.location.title,
    html: `<section class="block" id="location"><div class="wrap">
      ${head("📍", S.location.title)}
      <div class="loc">
        ${S.location.showMap ? `<div class="map reveal"><iframe loading="lazy" src="https://maps.google.com/maps?q=${q}&z=16&output=embed" title="지도"></iframe></div>` : ""}
        <div class="loc-info reveal">
          <div class="loc-row"><small>주소</small><b>${esc(S.address)}</b></div>
          <div class="loc-row"><small>전화</small><b>${esc(S.phone)}</b></div>
          <div class="map-links">
            <a href="https://map.kakao.com/?q=${q}" target="_blank" rel="noopener">카카오맵으로 보기</a>
            <a href="https://map.naver.com/p/search/${q}" target="_blank" rel="noopener">네이버지도로 보기</a>
          </div>
        </div>
      </div>
    </div></section>`,
  });
}

/* ---------- 화면에 그리기 ---------- */
document.getElementById("main").innerHTML = sections.map((s) => s.html).join("");
const NAV = S.nav || sections.filter((x) => x.id !== "top").map((x) => ({ label: x.menu, go: x.id }));
document.getElementById("navList").innerHTML = NAV
  .filter((n) => n.go === "top" || sections.some((x) => x.id === n.go))
  .map((n) => `<li><a href="#${esc(n.go)}">${esc(n.label)}</a></li>`)
  .join("");
const util = document.getElementById("hdUtil");
if (util) util.innerHTML = [
  `<a href="#top">${icon("home", 15, 1.8)}홈</a>`,
  S.phone ? `<a href="tel:${esc(S.phone.replace(/[^0-9]/g, ""))}">${icon("phone", 14, 1.8)}${esc(S.phone)}</a>` : "",
  S.links && S.links.waitlist ? `<a href="${esc(S.links.waitlist)}" target="_blank" rel="noopener">입소대기 신청</a>` : "",
].filter(Boolean).join('<i aria-hidden="true"></i>');

document.title = S.fullName || S.name;
document.querySelector('meta[name="description"]').content = S.description;
document.querySelector('meta[property="og:title"]').content = S.fullName || S.name;
document.querySelector('meta[property="og:description"]').content = S.description;
document.getElementById("brandName").textContent = S.name;
document.getElementById("brandSub").textContent = S.subName;
if (S.logo) document.getElementById("brandLogo").innerHTML = `<img src="${esc(S.logo)}" alt="">`;

document.getElementById("footName").textContent = S.name;
document.getElementById("footInfo").innerHTML = `${esc(S.address)}<br>☎ ${esc(S.phone)}`;
document.getElementById("footCopy").textContent = `© ${new Date().getFullYear()} ${S.name}`;
const linkNames = { blog: "블로그", instagram: "인스타그램", cafe: "카페·밴드", waitlist: "입소대기 신청" };
document.getElementById("footLinks").innerHTML = Object.entries(S.links)
  .filter(([, u]) => u)
  .map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${linkNames[k] || k}</a>`)
  .join("");

/* ---------- 움직임 ---------- */
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("solid", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const nav = document.getElementById("nav");
document.getElementById("menuBtn").addEventListener("click", () => {
  nav.classList.toggle("open");
  header.classList.add("solid");
});
nav.addEventListener("click", (e) => { if (e.target.tagName === "A") nav.classList.remove("open"); });

const io = new IntersectionObserver((entries) => {
  entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("on"); io.unobserve(en.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

const lb = document.getElementById("lightbox");
document.querySelectorAll(".story").forEach((el) => el.addEventListener("click", () => {
  lb.querySelector("img").src = el.dataset.src;
  lb.querySelector("p").textContent = el.dataset.text;
  lb.classList.add("open");
}));
lb.addEventListener("click", () => lb.classList.remove("open"));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") lb.classList.remove("open"); });

/* ---------- 마우스를 따라다니는 로고 (컴퓨터에서만) ---------- */
if (S.cursorBuddy && window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const buddy = document.createElement("img");
  buddy.src = S.cursorBuddy;
  buddy.alt = "";
  buddy.className = "cursor-buddy";
  document.body.appendChild(buddy);
  let mx = -300, my = -300, bx = mx, by = my, shown = false;
  document.addEventListener("mousemove", (e) => {
    mx = e.clientX; my = e.clientY;
    if (!shown) { bx = mx; by = my; buddy.classList.add("on"); shown = true; }
  });
  document.addEventListener("mouseleave", () => { buddy.classList.remove("on"); shown = false; });
  (function follow() {
    bx += (mx - bx) * 0.14; by += (my - by) * 0.14;
    const tilt = Math.max(-12, Math.min(12, (mx - bx) * 0.15));
    buddy.style.transform = `translate(${bx + 18}px, ${by + 22}px) rotate(${tilt}deg)`;
    requestAnimationFrame(follow);
  })();
}

/* ---------- 챗봇 (자주 묻는 질문 · 버튼형) ---------- */
if (S.chatbot && S.chatbot.show) {
  const C = S.chatbot;
  const telHref = "tel:" + String(S.phone).replace(/[^0-9]/g, "");
  const root = document.createElement("div");
  root.className = "cb";
  root.innerHTML = `
    <button class="cb-fab" type="button" aria-label="챗봇 열기">${S.logo ? `<img src="${esc(S.logo)}" alt="">` : "💬"}<span>물어보세요</span></button>
    <div class="cb-panel" role="dialog" aria-label="${esc(C.title)}">
      <div class="cb-head"><b>💬 ${esc(C.title)}</b><button class="cb-close" type="button" aria-label="닫기">✕</button></div>
      <div class="cb-body"></div>
      <div class="cb-foot"><a href="${telHref}">📞 전화로 문의하기</a></div>
    </div>`;
  document.body.appendChild(root);
  const body = root.querySelector(".cb-body");
  const add = (cls, html) => { const d = document.createElement("div"); d.className = "cb-msg " + cls; d.innerHTML = html; body.appendChild(d); body.scrollTop = body.scrollHeight; return d; };
  const menu = () => {
    const wrap = document.createElement("div"); wrap.className = "cb-menu";
    C.questions.forEach((it) => { const b = document.createElement("button"); b.type = "button"; b.textContent = it.q; b.addEventListener("click", () => answer(it)); wrap.appendChild(b); });
    const other = document.createElement("a"); other.href = telHref; other.textContent = "❓ 다른 질문은 전화로 물어볼게요"; wrap.appendChild(other);
    body.appendChild(wrap); body.scrollTop = body.scrollHeight;
  };
  const answer = (it) => {
    body.querySelectorAll(".cb-menu").forEach((m) => m.remove());
    add("me", esc(it.q));
    const typing = add("bot", '<span class="cb-dots"><i></i><i></i><i></i></span>');
    setTimeout(() => {
      const links = (it.links || []).map((l, i) => l.tel ? `<a class="cb-link" href="${telHref}">📞 ${esc(l.text)}</a>`
        : l.href ? `<a class="cb-link" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.text)} →</a>`
        : `<a class="cb-link" href="${esc(l.go)}" data-go="1">${esc(l.text)} →</a>`).join("");
      typing.innerHTML = esc(it.a).replace(/\n/g, "<br>") + (links ? `<div class="cb-links">${links}</div>` : "");
      const more = add("bot", "더 궁금한 것이 있으세요?"); more.classList.add("cb-more");
      menu();
      body.scrollTo({ top: typing.offsetTop - 10, behavior: "smooth" });
    }, 450);
  };
  let started = false;
  const open = () => { root.classList.add("open"); if (!started) { started = true; add("bot", esc(C.hello).replace(/\n/g, "<br>")); menu(); } };
  root.querySelector(".cb-fab").addEventListener("click", () => root.classList.contains("open") ? root.classList.remove("open") : open());
  root.querySelector(".cb-close").addEventListener("click", () => root.classList.remove("open"));
  body.addEventListener("click", (e) => { const a = e.target.closest("a[data-go]"); if (a) root.classList.remove("open"); });
}

/* ---------- 노래 재생 (한 번에 한 곡만, 눌렀을 때만 재생) ---------- */
document.querySelectorAll(".song").forEach((box) => {
  const audio = box.querySelector("audio"), btn = box.querySelector(".song-btn"), bar = box.querySelector(".song-bar i");
  const stopOthers = () => document.querySelectorAll(".song audio").forEach((a) => { if (a !== audio) a.pause(); });
  btn.addEventListener("click", () => { if (audio.paused) { stopOthers(); audio.play(); } else audio.pause(); });
  audio.addEventListener("play", () => { box.classList.add("playing"); btn.textContent = "❚❚"; });
  audio.addEventListener("pause", () => { box.classList.remove("playing"); btn.textContent = "▶"; });
  audio.addEventListener("ended", () => { audio.currentTime = 0; bar.style.width = "0"; });
  audio.addEventListener("timeupdate", () => { if (audio.duration) bar.style.width = (audio.currentTime / audio.duration * 100) + "%"; });
  box.querySelector(".song-bar").addEventListener("click", (e) => { const r = e.currentTarget.getBoundingClientRect(); if (audio.duration) audio.currentTime = audio.duration * (e.clientX - r.left) / r.width; });
});

/* ---------- 배경 음악 ---------- */
if (S.bgm && S.bgm.show && S.bgm.file) {
  const bgm = new Audio(S.bgm.file);
  bgm.loop = true; bgm.volume = S.bgm.volume ?? 0.3;
  const btn = document.createElement("button");
  btn.type = "button"; btn.className = "bgm-btn";
  document.body.appendChild(btn);
  let wantOn = true;
  try { wantOn = localStorage.getItem("bgm") !== "off"; } catch (e) {}
  const show = () => { const on = !bgm.paused; btn.classList.toggle("on", on); btn.textContent = on ? "🎵" : "🔇"; btn.setAttribute("aria-label", on ? "배경 음악 끄기" : "배경 음악 켜기"); btn.title = btn.getAttribute("aria-label"); };
  bgm.addEventListener("play", show); bgm.addEventListener("pause", show); show();
  const start = () => { if (wantOn && bgm.paused) bgm.play().catch(() => {}); };
  const firstTouch = (e) => { if (e.target.closest && e.target.closest(".bgm-btn")) return; start(); ["pointerdown", "keydown", "touchstart"].forEach((t) => document.removeEventListener(t, firstTouch)); };
  ["pointerdown", "keydown", "touchstart"].forEach((t) => document.addEventListener(t, firstTouch));
  if (wantOn) bgm.play().catch(() => {});
  btn.addEventListener("click", () => {
    wantOn = bgm.paused;
    if (wantOn) bgm.play().catch(() => {}); else bgm.pause();
    try { localStorage.setItem("bgm", wantOn ? "on" : "off"); } catch (e) {}
  });
  document.querySelectorAll(".song audio").forEach((a) => a.addEventListener("play", () => bgm.pause()));
}

/* 홈페이지를 그려 주는 파일입니다. 내용은 content.js 에서 바꾸세요. (이 파일은 고치지 않아도 됩니다) */

const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const S = SITE;

function head(icon, title, text, banner) {
  return `<div class="sec-head reveal">${banner ? `<img class="sec-banner" src="${esc(banner)}" alt="The Daon HAPPY KIDS">` : `<div class="icon">${icon}</div>`}<h2>${esc(title)}</h2>${text ? `<p>${esc(text)}</p>` : ""}</div>`;
}

const sections = [];

// 하루 일과 칸 색깔 (진한 색, 연한 바탕) — 반 캐릭터 색과 맞춤
const ROUTINE_COLORS = [
  ["#f06595", "#ffe3ec"], ["#fd7e14", "#fff0e0"], ["#e09f00", "#fff8d6"], ["#40c057", "#e6f8e9"],
  ["#15aabf", "#e0f7fa"], ["#339af0", "#e3f0ff"], ["#9775fa", "#f0ebff"], ["#4c5fd5", "#e5e8fb"],
];

// 맨 위 큰 사진
sections.push({
  id: "top", menu: "홈",
  html: `<section class="hero${S.hero.textPosition === "bottom" ? " text-bottom" : ""}" id="top">
    <div class="hero-bg" style="background-image:url('${esc(S.hero.photo)}')"></div>
    <div class="wrap">
      <h1>${esc(S.hero.title)}</h1>
      <p>${esc(S.hero.text)}</p>
      <div class="hero-btns">
        ${S.enroll.show ? `<a class="btn btn-main" href="#enroll">${esc(S.hero.button1)} 🌿</a>` : ""}
        ${S.story.show ? `<a class="btn btn-ghost" href="#story">${esc(S.hero.button2)} ♡</a>` : ""}
      </div>
    </div>
    <a class="scroll-hint" href="#${S.day.show ? "day" : "about"}" aria-label="아래로">⌄</a>
  </section>`,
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
    const flowers = [["🌼", 4, 20, 46], ["🌷", 11, 6, 40], ["🌸", 19, 24, 38], ["🌼", 33, 8, 34], ["🌷", 46, 16, 36], ["🌸", 60, 6, 40], ["🌼", 72, 22, 36], ["🌷", 83, 8, 42], ["🌸", 91, 24, 46], ["🌼", 97, 6, 34]];
    return `<section class="block ph-pastel" id="philosophy">
    <i class="ph-cloud c1"></i><i class="ph-cloud c2"></i><i class="ph-cloud c3"></i><i class="ph-rainbow"></i>
    <span class="ph-leaf l1" aria-hidden="true">🌿</span><span class="ph-leaf l2" aria-hidden="true">🍃</span>
    <div class="wrap">
      <div class="ph-title reveal">
        ${ph.banner ? `<img class="ph-title-logo" src="${esc(ph.banner)}" alt="The Daon HAPPY KIDS">` : ""}
        <div class="ph-badge"><span>🌿</span><h2>${esc(ph.title)}</h2><span class="flip">🌿</span></div>
      </div>
      <div class="ph-top reveal">
        ${ph.kids && ph.kids[0] ? `<img class="ph-kid" src="${esc(ph.kids[0])}" alt="">` : "<i></i>"}
        <div class="ph-head">
          <h3 class="ph-headline">${lines.map((l, k) => (k === lines.length - 1 ? `<span class="hl">${esc(l)}</span>` : esc(l))).join("<br>")}</h3>
          <p class="ph-quote">♡ ${esc(ph.quote)} ♡</p>
        </div>
        ${ph.kids && ph.kids[1] ? `<img class="ph-kid" src="${esc(ph.kids[1])}" alt="">` : "<i></i>"}
      </div>
      <div class="ph-board reveal">
        <div class="ph-center"><span class="sp" aria-hidden="true">✨</span>${ph.centerImage ? `<img src="${esc(ph.centerImage)}" alt="">` : S.logo ? `<img src="${esc(S.logo)}" alt="">` : "🌱"}<b>${esc(ph.center)}</b></div>
        ${ph.items.map((it, ix) => `<div class="ph-card ${ix % 2 ? "r" : "l"}${it.rainbow ? " rainbow" : ""}" style="--c:${esc(it.color)};--b1:${esc((it.bg || ["#fff", "#fff"])[0])};--b2:${esc((it.bg || ["#fff", "#fff"])[1])};--edge:${esc(it.edge || "#e5dccb")}">
          <h4>${esc(it.name)}</h4>
          <div class="ph-keys">${it.keywords.map((k, n) => `<span>${it.kicons && it.kicons[n] ? `<em>${esc(it.kicons[n])}</em>` : ""}${esc(k)}</span>`).join("")}</div>
          <div class="ph-aim"><b>${esc(it.aim)}</b><small>${esc(it.sub)}</small></div>
          ${it.deco ? `<span class="ph-deco" aria-hidden="true">${esc(it.deco)}</span>` : ""}
        </div>`).join("")}
      </div>
    </div>
    <div class="ph-grass" aria-hidden="true">${flowers.map((f) => `<span style="left:${f[1]}%;bottom:${f[2]}px;font-size:${f[3]}px">${f[0]}</span>`).join("")}</div>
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
  html: `<section class="block" id="routine"><div class="wrap">
    ${head("⏰", S.routine.title, "", S.routine.banner)}
    <div class="routine2">${S.routine.items.map((r, i) => {
      const c = ROUTINE_COLORS[i % ROUTINE_COLORS.length];
      return `<div class="rt reveal" style="--c:${c[0]};--c-soft:${c[1]}">
        <div class="rt-top"><span class="rt-num">${i + 1}</span><span class="rt-time">${esc(r.time)}</span></div>
        <div class="rt-icon">${esc(r.icon || "⏰")}</div>
        <b class="rt-name">${esc(r.name)}</b><p>${esc(r.text)}</p>
      </div>`;
    }).join("")}</div>
  </div></section>`,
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
const NAV_ICONS = {
  home: '<path d="M3 11.5 12 4l9 7.5"/><path d="M5.5 10v9.5h13V10" fill="currentColor" fill-opacity=".15"/><path d="M10 19.5v-5h4v5"/>',
  sprout: '<path d="M12 21v-9"/><path d="M12 12c0-4-3-6.500-8-6 0 4 3 6.500 8 6z" fill="currentColor" fill-opacity=".2"/><path d="M12 14c0-3.500 2.500-6 7.500-5.500 0 3.500-2.500 6-7.500 5.500z" fill="currentColor" fill-opacity=".2"/>',
  heart: '<path d="M12 20s-8-4.800-8-10.500A4.500 4.500 0 0 1 12 7a4.500 4.500 0 0 1 8 2.500C20 15.200 12 20 12 20z" fill="currentColor" fill-opacity=".25"/>',
  camera: '<path d="M4 8h3.500l1.500-2.500h6L16.500 8H20v11H4z" fill="currentColor" fill-opacity=".15"/><circle cx="12" cy="13.500" r="3.500"/>',
  calendar: '<rect x="4" y="5.500" width="16" height="14.500" rx="2.500" fill="currentColor" fill-opacity=".15"/><path d="M4 10.500h16M8.500 3.500v4M15.500 3.500v4"/><path d="M8.500 14.500h2M13.500 14.500h2"/>',
  megaphone: '<path d="M4 10v4h3l8 4V6L7 10z" fill="currentColor" fill-opacity=".25"/><path d="M18 9.500c1.500 1.500 1.500 3.500 0 5"/><path d="M7 14l1.500 5"/>',
  doc: '<path d="M6 3.500h8l4 4V20.500H6z" fill="currentColor" fill-opacity=".15"/><path d="M14 3.500v4h4M9 12h6M9 15.500h6"/>',
  pin: '<path d="M12 21s-6.500-6-6.500-11a6.500 6.500 0 0 1 13 0c0 5-6.500 11-6.500 11z" fill="currentColor" fill-opacity=".2"/><circle cx="12" cy="10" r="2.500"/>',
};
const NAV = S.nav || sections.filter((x) => x.id !== "top").map((x) => ({ label: x.menu, go: x.id }));
document.getElementById("navList").innerHTML = NAV
  .filter((n) => n.go === "top" || sections.some((x) => x.id === n.go))
  .map((n) => `<li style="--ic:${esc(n.color || "#4f8a5b")};--bg:${esc(n.bg || "#f6f1e7")}"><a href="#${esc(n.go)}">${n.icon ? `<span class="nav-ic"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${NAV_ICONS[n.icon] || ""}</svg></span>` : ""}<span class="nav-tx">${esc(n.label)}</span></a></li>`)
  .join("");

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
const onScroll = () => header.classList.toggle("solid", window.scrollY > 60);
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

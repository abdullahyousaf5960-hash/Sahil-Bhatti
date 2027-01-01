/* ================================================================
   Sahil Bhatti — Interactive TikTok Creator Experience
   Verified Profile: https://www.tiktok.com/@muhammadsahil5834
   Slider: Directional 3D Deck Card-Slide Transitions
   Background: Auto-animated dim "Untitled video.gif"
   ================================================================ */

const SHORT_URL = "https://vm.tiktok.com/ZS95MRS9FH93e-cAdwL/";
const HANDLE = "@muhammadsahil5834";
const BASE_LIKES = 30;

// Real public TikTok posts retrieved from @muhammadsahil5834
const TIKTOK_CLIPS = [
  {
    id: "7719116291805695250",
    title: "ہارٹ پورٹریٹ کولیج",
    category: "portraits",
    categoryLabel: "پورٹریٹ",
    views: 74,
    sound: "saima sheikh 😊’s original sound",
    description: "چشمے اور دل کے خوبصورت ایفیکٹ کے ساتھ ایڈٹ شدہ تصویر — ساحل کی سب سے زیادہ دیکھی گئی ویڈیو۔",
    theme: "clip-theme-red",
    usePortrait: true,
    url: "https://www.tiktok.com/@muhammadsahil5834/video/7719116291805695250"
  },
  {
    id: "7718268976823880966",
    title: "محلے کی دکان",
    category: "local",
    categoryLabel: "مقامی زندگی",
    views: 63,
    sound: "Muhammad Sahil’s original sound",
    description: "سنیکس اور سامان سے بھری مقامی جنرل اسٹور کی خوبصورت جھلک۔",
    theme: "clip-theme-cyan",
    usePortrait: false,
    url: "https://www.tiktok.com/@muhammadsahil5834/video/7718268976823880966"
  },
  {
    id: "7721730799191493896",
    title: "میرے فہد جان 😄",
    category: "portraits",
    categoryLabel: "پورٹریٹ",
    views: 24,
    sound: "Muhammad Sahil’s original sound",
    description: "گلابی شلوار قمیض میں کلاسک صوفے پر بیٹھے خوبصورت تصویر۔",
    theme: "clip-theme-cyan",
    usePortrait: true,
    url: "https://www.tiktok.com/@muhammadsahil5834/video/7721730799191493896"
  },
  {
    id: "7718050764098211079",
    title: "دکان کی چھٹی کا سوال",
    category: "local",
    categoryLabel: "مقامی زندگی",
    views: 8,
    sound: "Muhammad Sahil’s original sound",
    description: "دکان کی تصویر کے ساتھ فالورز کے لیے دلچسپ اردو سوال۔",
    urduOverlay: "آپ کس دن کی چھٹی کرتے ہیں",
    theme: "clip-theme-red",
    usePortrait: false,
    url: "https://www.tiktok.com/@muhammadsahil5834/video/7718050764098211079"
  },
  {
    id: "7718072884182371602",
    title: "نور جہاں کلاسک",
    category: "classic",
    categoryLabel: "کلاسک",
    views: 7,
    sound: "Muhammad Sahil’s original sound",
    description: "ملکہ ترنم نور جہاں کی یاد میں بلیک اینڈ وائٹ تھرو بیک ویڈیو۔",
    theme: "clip-theme-mono",
    usePortrait: false,
    url: "https://www.tiktok.com/@muhammadsahil5834/video/7718072884182371602"
  },
  {
    id: "7718026916237790465",
    title: "ونٹیج بلیک اینڈ وائٹ",
    category: "classic",
    categoryLabel: "ونٹیج",
    views: 7,
    sound: "Ansari 😎😎😎😎’s original sound",
    description: "چشمے اور کلاسک انداز میں بلیک اینڈ وائٹ پورٹریٹ۔",
    theme: "clip-theme-mono",
    usePortrait: false,
    url: "https://www.tiktok.com/@muhammadsahil5834/video/7718026916237790465"
  },
  {
    id: "7710161750972190004",
    title: "فون لاجک میم",
    category: "classic",
    categoryLabel: "مزاح",
    views: 6,
    sound: "Muhammad Sahil’s original sound",
    description: "ہنسی مذاق سے بھرپور اردو کامیڈی میم۔",
    urduOverlay: "فون خراب = بچے کی غلطی\nL.H.S. = R.H.S.",
    theme: "clip-theme-cyan",
    usePortrait: false,
    url: "https://www.tiktok.com/@muhammadsahil5834/video/7710161750972190004"
  },
  {
    id: "7718022867446779143",
    title: "بلیک سوٹ اور ٹائی لُک",
    category: "portraits",
    categoryLabel: "پورٹریٹ",
    views: 3,
    sound: "Ch UXair BhaTTi👑’s original sound",
    description: "نفیس بلیک سوٹ اور ٹائی میں آؤٹ ڈور تصویر۔",
    theme: "clip-theme-red",
    usePortrait: true,
    url: "https://www.tiktok.com/@muhammadsahil5834/video/7718022867446779143"
  }
];

const DEFAULT_COMMENTS = [
  { author: "لاہور وائبز", text: "بہت خوبصورت تصویر ہے ساحل بھائی!" },
  { author: "چوہدری عثمان", text: "L.H.S. = R.H.S. والا میم دیکھ کر بہت ہنسی آئی!" },
  { author: "عائشہ", text: "نور جہاں والی کلاسک ویڈیو بہت اچھی لگی۔" }
];

function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveState(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* ignore storage limits */
  }
}

const state = {
  liked: loadState("sb_liked", false),
  saved: loadState("sb_saved", false),
  comments: loadState("sb_comments", DEFAULT_COMMENTS),
  activeSlide: 0,
  activeFilter: "all"
};

// Elements
const slidesDeck = document.getElementById("slidesDeck");
const slides = Array.from(document.querySelectorAll(".slide"));
const navButtons = Array.from(document.querySelectorAll("[data-slide-target]"));
const topTabs = Array.from(document.querySelectorAll(".top-tab"));
const slideDots = Array.from(document.querySelectorAll(".slide-dot"));
const bnavItems = Array.from(document.querySelectorAll(".bnav-item"));
const topProgressFill = document.getElementById("topProgressFill");
const slideCounterPill = document.getElementById("slideCounterPill");
const slideWipe = document.getElementById("slideWipe");
const globalGifBackdrop = document.getElementById("globalGifBackdrop");
const toastEl = document.getElementById("toast");

let toastTimer = null;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("is-open");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("is-open"), 2400);
}

// ================================================================
// 3D DIRECTIONAL DECK SLIDER
// ================================================================
let isTransitioning = false;
let wheelCooldown = 0;

function triggerWipe(direction) {
  slideWipe.classList.remove("is-wiping-next", "is-wiping-prev");
  void slideWipe.offsetWidth; // restart CSS animation cleanly
  slideWipe.classList.add(direction > 0 ? "is-wiping-next" : "is-wiping-prev");
}

function goToSlide(targetIndex) {
  const next = Math.max(0, Math.min(slides.length - 1, targetIndex));
  if (next === state.activeSlide || isTransitioning) return;

  const direction = next > state.activeSlide ? 1 : -1;
  isTransitioning = true;
  state.activeSlide = next;
  slidesDeck.dataset.activeSlide = String(next);

  slides.forEach((slide, i) => {
    slide.classList.remove("is-active", "is-before", "is-after");
    if (i < next) slide.classList.add("is-before");
    else if (i > next) slide.classList.add("is-after");
    else {
      slide.scrollTop = 0;
      slide.classList.add("is-active");
    }
  });

  // Dim GIF slightly behind content slides so text stays razor sharp
  globalGifBackdrop.classList.toggle("is-dimmed", next > 0);
  triggerWipe(direction);

  // Sync navigation states
  [topTabs, slideDots, bnavItems].forEach((group) => {
    group.forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.slideTarget) === next);
    });
  });

  topProgressFill.style.width = `${((next + 1) / slides.length) * 100}%`;
  slideCounterPill.textContent = `${String(next + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;

  setTimeout(() => {
    isTransitioning = false;
  }, 240);
}

// Button bindings
navButtons.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    const target = btn.dataset.slideTarget;
    if (target === undefined) return;
    if (btn.tagName === "A") e.preventDefault();
    goToSlide(Number(target));
  });
});

// Keyboard arrow navigation
document.addEventListener("keydown", (e) => {
  if (["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) return;
  const gameModalEl = document.getElementById("gameModal");
  if (gameModalEl && !gameModalEl.hidden) {
    if (e.key === "Escape") closeGameModal();
    return;
  }
  if (!document.getElementById("commentsDrawer").hidden) {
    if (e.key === "Escape") closeCommentsDrawer();
    return;
  }
  if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "PageDown") {
    e.preventDefault();
    goToSlide(state.activeSlide + 1);
  } else if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp") {
    e.preventDefault();
    goToSlide(state.activeSlide - 1);
  }
});

// Mouse wheel navigation (only when at top/bottom edge of active slide)
slidesDeck.addEventListener("wheel", (e) => {
  if (!document.getElementById("commentsDrawer").hidden || !document.getElementById("gameModal").hidden) return;
  if (e.target.closest("#reelTrack") && Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

  const now = Date.now();
  if (now - wheelCooldown < 320) return;

  const active = slides[state.activeSlide];
  const atTop = active.scrollTop <= 2;
  const atBottom = active.scrollTop + active.clientHeight >= active.scrollHeight - 4;
  const dominantDelta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
  if (Math.abs(dominantDelta) < 28) return;

  if (dominantDelta > 0 && (Math.abs(e.deltaX) > Math.abs(e.deltaY) || atBottom)) {
    wheelCooldown = now;
    goToSlide(state.activeSlide + 1);
  } else if (dominantDelta < 0 && (Math.abs(e.deltaX) > Math.abs(e.deltaY) || atTop)) {
    wheelCooldown = now;
    goToSlide(state.activeSlide - 1);
  }
}, { passive: true });

// Mobile touch swipe navigation (horizontal swipe switches slides; respects reel carousel)
let touchStartX = 0;
let touchStartY = 0;
let touchInReel = false;

slidesDeck.addEventListener("touchstart", (e) => {
  if (!e.touches.length) return;
  touchStartX = e.touches[0].clientX;
  touchStartY = e.touches[0].clientY;
  touchInReel = Boolean(e.target.closest("#reelTrack"));
}, { passive: true });

slidesDeck.addEventListener("touchend", (e) => {
  if (touchInReel || !e.changedTouches.length) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  const dy = e.changedTouches[0].clientY - touchStartY;

  if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.25) {
    if (dx < 0) goToSlide(state.activeSlide + 1);
    else goToSlide(state.activeSlide - 1);
  }
}, { passive: true });

// Trigger smooth initial appearance animation on first load
slides.forEach((slide, i) => {
  slide.classList.remove("is-active", "is-before", "is-after");
  if (i === 0) slide.classList.remove("is-active");
  else slide.classList.add("is-after");
});
requestAnimationFrame(() => {
  requestAnimationFrame(() => {
    slides[0].classList.add("is-active");
  });
});
topProgressFill.style.width = `${(1 / slides.length) * 100}%`;

// ================================================================
// TIKTOK ACTION RAIL (Like, Bookmark, Share, Sound Disc)
// ================================================================
const btnLike = document.getElementById("btnLike");
const likeCountEl = document.getElementById("likeCount");
const heroLikesStat = document.getElementById("heroLikesStat");
const btnBookmark = document.getElementById("btnBookmark");
const bookmarkLabel = document.getElementById("bookmarkLabel");
const btnShare = document.getElementById("btnShare");
const btnDiscToggle = document.getElementById("btnDiscToggle");
const burstLayer = document.getElementById("burstLayer");

function renderLikeState() {
  const total = BASE_LIKES + (state.liked ? 1 : 0);
  btnLike.classList.toggle("is-liked", state.liked);
  btnLike.setAttribute("aria-pressed", String(state.liked));
  likeCountEl.textContent = String(total);
  heroLikesStat.textContent = String(total);
}

function spawnBurst(originEl) {
  const rect = originEl.getBoundingClientRect();
  const colors = ["#fe2c55", "#25f4ee", "#ff6b8b", "#ffffff"];
  for (let i = 0; i < 8; i++) {
    const heart = document.createElement("span");
    heart.className = "burst-heart";
    heart.textContent = i % 3 === 0 ? "✦" : "♥";
    heart.style.left = `${rect.left + rect.width / 2}px`;
    heart.style.top = `${rect.top + rect.height / 2}px`;
    heart.style.color = colors[i % colors.length];
    const angle = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.4;
    const dist = 42 + Math.random() * 48;
    heart.style.setProperty("--dx", `${Math.cos(angle) * dist}px`);
    heart.style.setProperty("--dy", `${Math.sin(angle) * dist - 28}px`);
    burstLayer.appendChild(heart);
    setTimeout(() => heart.remove(), 950);
  }
}

btnLike.addEventListener("click", () => {
  state.liked = !state.liked;
  saveState("sb_liked", state.liked);
  renderLikeState();
  if (state.liked) {
    spawnBurst(btnLike);
    showToast("ساحل بھٹی کی پروفائل پسند کی گئی ❤️");
  }
});

function renderBookmarkState() {
  btnBookmark.classList.toggle("is-saved", state.saved);
  btnBookmark.setAttribute("aria-pressed", String(state.saved));
  bookmarkLabel.textContent = state.saved ? "محفوظ ✓" : "محفوظ";
}

btnBookmark.addEventListener("click", () => {
  state.saved = !state.saved;
  saveState("sb_saved", state.saved);
  renderBookmarkState();
  showToast(state.saved ? "پسندیدہ میں محفوظ کر لیا گیا" : "پسندیدہ سے ہٹا دیا گیا");
});

async function copyText(text, label) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(`${label} کاپی ہو گیا!`);
  } catch {
    const input = document.createElement("input");
    input.value = text;
    document.body.appendChild(input);
    input.select();
    document.execCommand("copy");
    input.remove();
    showToast(`${label} کاپی ہو گیا!`);
  }
}

btnShare.addEventListener("click", async () => {
  if (navigator.share) {
    try {
      await navigator.share({
        title: "Sahil Bhatti on TikTok",
        text: "Check out Sahil Bhatti (@muhammadsahil5834) on TikTok!",
        url: SHORT_URL
      });
      return;
    } catch {
      /* user cancelled or fallback */
    }
  }
  copyText(SHORT_URL, "ٹک ٹاک شیئر لنک");
});

btnDiscToggle.addEventListener("click", () => {
  const paused = btnDiscToggle.classList.toggle("is-paused");
  showToast(paused ? "ساؤنڈ ڈسک رک گئی" : "ساؤنڈ ڈسک چل رہی ہے");
});

document.getElementById("btnCopyHandle").addEventListener("click", () => copyText(HANDLE, "ہینڈل"));
document.getElementById("btnCopyLink").addEventListener("click", () => copyText(SHORT_URL, "شیئر لنک"));

// ================================================================
// COMMENTS DRAWER & FAN NOTE FORM
// ================================================================
const commentsDrawer = document.getElementById("commentsDrawer");
const commentList = document.getElementById("commentList");
const commentCountEl = document.getElementById("commentCount");
const drawerCommentCount = document.getElementById("drawerCommentCount");

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[ch]));
}

function renderComments() {
  commentCountEl.textContent = String(state.comments.length);
  drawerCommentCount.textContent = String(state.comments.length);
  commentList.innerHTML = state.comments
    .map((c) => `
      <li class="comment-item">
        <span class="comment-avatar" aria-hidden="true">${escapeHtml(c.author.charAt(0).toUpperCase())}</span>
        <div class="comment-body">
          <strong>${escapeHtml(c.author)}</strong>
          <p>${escapeHtml(c.text)}</p>
        </div>
      </li>
    `)
    .join("");
}

function addComment(text) {
  const clean = text.trim();
  if (!clean) return;
  state.comments.unshift({ author: "مداح", text: clean });
  saveState("sb_comments", state.comments);
  renderComments();
  showToast("آپ کا پیغام پوسٹ ہو گیا!");
}

function closeCommentsDrawer() {
  commentsDrawer.hidden = true;
}

document.getElementById("btnComments").addEventListener("click", () => {
  commentsDrawer.hidden = false;
  renderComments();
});

document.getElementById("closeComments").addEventListener("click", closeCommentsDrawer);
commentsDrawer.addEventListener("click", (e) => {
  if (e.target === commentsDrawer) closeCommentsDrawer();
});

document.getElementById("drawerCommentForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("drawerCommentInput");
  addComment(input.value);
  input.value = "";
});

document.getElementById("fanNoteForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.getElementById("fanNoteInput");
  if (!input.value.trim()) {
    showToast("پہلے کچھ لکھیں!");
    return;
  }
  addComment(input.value);
  input.value = "";
});

// ================================================================
// HORIZONTAL SLIDING TIKTOK REEL
// ================================================================
const reelTrack = document.getElementById("reelTrack");
const reelProgressFill = document.getElementById("reelProgressFill");
const filterChips = Array.from(document.querySelectorAll(".filter-chip"));

function renderClips(filter) {
  state.activeFilter = filter;
  const items = filter === "all"
    ? TIKTOK_CLIPS
    : TIKTOK_CLIPS.filter((clip) => clip.category === filter);

  reelTrack.innerHTML = items.map((clip) => {
    const centerBlock = clip.urduOverlay
      ? `<div class="clip-quote-center"><p class="clip-urdu" lang="ur">${escapeHtml(clip.urduOverlay).replace(/\n/g, "<br/>")}</p></div>`
      : `<div class="clip-quote-center"><div class="clip-play-emblem" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></div></div>`;

    const bgImage = clip.usePortrait
      ? `<img src="assets/sahil-bhatti.jpg" alt="" loading="lazy" />`
      : "";

    return `
      <article class="clip-card ${clip.theme}">
        <div class="clip-card-bg" aria-hidden="true">${bgImage}</div>
        <div class="clip-card-gradient" aria-hidden="true"></div>

        <div class="clip-top-row">
          <span class="clip-cat-pill">${escapeHtml(clip.categoryLabel)}</span>
          <span class="clip-views-pill">▷ ${clip.views}</span>
        </div>

        ${centerBlock}

        <div class="clip-bottom">
          <h3 class="clip-title">${escapeHtml(clip.title)}</h3>
          <p class="clip-desc">${escapeHtml(clip.description)}</p>
          <span class="clip-sound">♪ ${escapeHtml(clip.sound)}</span>
          <a href="${clip.url}" target="_blank" rel="noopener noreferrer" class="clip-open-btn">
            ٹک ٹاک پر دیکھیں ↗
          </a>
        </div>
      </article>
    `;
  }).join("");

  reelTrack.scrollTo({ left: 0, behavior: "smooth" });
  updateReelProgress();
}

function updateReelProgress() {
  const maxScroll = reelTrack.scrollWidth - reelTrack.clientWidth;
  if (maxScroll <= 0) {
    reelProgressFill.style.width = "100%";
    return;
  }
  const pct = 18 + (reelTrack.scrollLeft / maxScroll) * 82;
  reelProgressFill.style.width = `${Math.min(100, pct)}%`;
}

reelTrack.addEventListener("scroll", updateReelProgress, { passive: true });
window.addEventListener("resize", updateReelProgress);

document.getElementById("carouselPrev").addEventListener("click", () => {
  reelTrack.scrollBy({ left: -272, behavior: "smooth" });
});

document.getElementById("carouselNext").addEventListener("click", () => {
  reelTrack.scrollBy({ left: 272, behavior: "smooth" });
});

filterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    filterChips.forEach((c) => {
      const active = c === chip;
      c.classList.toggle("is-active", active);
      c.setAttribute("aria-selected", String(active));
    });
    renderClips(chip.dataset.filter);
  });
});

// ================================================================
// PORTRAIT 3D TILT INTERACTION
// ================================================================
const portraitCard = document.getElementById("portraitCard");
if (portraitCard && window.matchMedia("(pointer: fine)").matches) {
  portraitCard.addEventListener("mousemove", (e) => {
    const rect = portraitCard.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    portraitCard.style.animation = "none";
    portraitCard.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 14}deg) translateY(-4px)`;
  });
  portraitCard.addEventListener("mouseleave", () => {
    portraitCard.style.transform = "";
    portraitCard.style.animation = "";
  });
}

// ================================================================
// CINEMATIC AMBIENT BOKEH / DUST CANVAS
// ================================================================
(function initHeroParticles() {
  const canvas = document.getElementById("heroParticles");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  const count = window.innerWidth < 768 ? 14 : 26;
  const particles = [];

  function resize() {
    width = canvas.width = Math.max(1, Math.floor(window.innerWidth));
    height = canvas.height = Math.max(1, Math.floor(window.innerHeight));
  }

  function makeParticle(randomY) {
    const isCyan = Math.random() < 0.5;
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : height + 10,
      r: 0.9 + Math.random() * 2.4,
      vx: (Math.random() - 0.5) * 0.28,
      vy: -(0.18 + Math.random() * 0.42),
      alpha: 0.14 + Math.random() * 0.34,
      color: isCyan ? "37, 244, 238" : "254, 44, 85"
    };
  }

  resize();
  for (let i = 0; i < count; i++) particles.push(makeParticle(true));
  window.addEventListener("resize", resize);

  function frame() {
    if (!document.getElementById('gameModal')?.hidden) { requestAnimationFrame(frame); return; }
    ctx.clearRect(0, 0, width, height);
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx;
      p.y += p.vy;
      if (p.y < -12 || p.x < -12 || p.x > width + 12) {
        particles[i] = makeParticle(false);
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
      ctx.fill();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();


// ================================================================
// GAMES SECTION: PLAY IN BROWSER + INSTALL ANDROID APKs
// ================================================================
const GAMES_LIST = [
  {
    id: "ludo-multiplayer",
    title: "Ludo Multiplayer",
    type: "browser",
    typeLabel: "براؤزر میں کھیلیں",
    genre: "بورڈ گیم • Poki",
    badge: "4.2★ مقبول",
    bannerClass: "banner-ludo",
    description: "Freak X Apps کا کلاسک لوڈو بورڈ گیم — چھکا لگائیں، اپنی گوٹیاں گھر پہنچائیں، اور موبائل یا کمپیوٹر پر کھیلیں۔",
    tags: ["بغیر ڈاؤن لوڈ", "بورڈ گیم", "موبائل و پی سی"],
    playUrl: "https://poki.com/en/g/ludo-multiplayer",
    openNote: "ٹپ: Poki گیمز نئے ٹیب میں بہترین چلتے ہیں — اگر یہاں نہ کھلے تو نئے ٹیب میں کھولیں۔"
  },
  {
    id: "deadshot",
    title: "DEADSHOT.io",
    type: "browser",
    typeLabel: "براؤزر میں کھیلیں",
    genre: "ملٹی پلیئر شوٹر",
    badge: "ویب شوٹر",
    bannerClass: "banner-deadshot",
    description: "تیز رفتار آن لائن شوٹنگ گیم جو بغیر ڈاؤن لوڈ کیے سیدھا براؤزر میں کھیلی جا سکتی ہے۔",
    tags: ["بغیر ڈاؤن لوڈ", "ملٹی پلیئر", "آن لائن"],
    playUrl: "https://deadshot.io/",
    openNote: "ٹپ: اگر ایمبیڈ نہ ہو یا ایرر آئے تو نئے ٹیب میں کھولیں۔"
  },
  {
    id: "vice-city",
    title: "GTA Vice City",
    type: "browser",
    typeLabel: "براؤزر میں کھیلیں",
    genre: "اوپن ورلڈ کلاسک",
    badge: "مکمل ویب ایڈیشن",
    bannerClass: "banner-vicecity",
    description: "مشہور GTA Vice City اب براؤزر میں — سیو مینیجر، کنٹرولر اور موبائل ٹچ کنٹرولز کے ساتھ۔",
    tags: ["موبائل و پی سی", "سیو مینیجر", "کنٹرولر"],
    playUrl: "https://quenq.com/apps/vice-city/"
  },
  {
    id: "project-igi",
    title: "Project I.G.I.",
    type: "browser",
    typeLabel: "براؤزر میں کھیلیں",
    genre: "ٹیکٹیکل ایکشن FPS",
    badge: "14 مشنز",
    bannerClass: "banner-igi",
    description: "مشہور کلاسک Project I.G.I. تمام 14 مشنز، وائیڈ اسکرین، اور موبائل ٹچ کنٹرولز کے ساتھ۔",
    tags: ["14 مشنز", "ٹچ کنٹرولز", "موبائل و پی سی"],
    playUrl: "https://quenq.com/apps/project-igi/"
  },
  {
    id: "gta-3",
    title: "GTA III",
    type: "browser",
    typeLabel: "براؤزر میں کھیلیں",
    genre: "اوپن ورلڈ ایکشن",
    badge: "مکمل ویب ایڈیشن",
    bannerClass: "banner-gta3",
    description: "GTA III براؤزر میں — ریڈیو اسٹیشنز، سیو بیک اپ، اور ٹچ کنٹرولز کے ساتھ۔",
    tags: ["موبائل و پی سی", "ریڈیو", "سیو بیک اپ"],
    playUrl: "https://quenq.com/apps/gta-3/"
  },
  {
    id: "bhagoo-meri-jan",
    title: "بھاگو میری جان (Bhagoo Meri Jan)",
    type: "install",
    typeLabel: "APK انسٹال کریں",
    genre: "اینڈرائیڈ گیم",
    badge: "33.7 MB",
    bannerClass: "banner-bhagoo",
    description: "گوگل ڈرائیو سے اینڈرائیڈ APK ڈاؤن لوڈ کر کے اپنے فون میں انسٹال کریں اور کھیلیں۔",
    tags: ["اینڈرائیڈ APK", "33.7 MB", "گوگل ڈرائیو"],
    downloadUrl: "https://drive.google.com/uc?export=download&id=1GKJFD1NQk_B_7HtNEW5wadhVqGQK8RsU",
    driveUrl: "https://drive.google.com/file/d/1GKJFD1NQk_B_7HtNEW5wadhVqGQK8RsU/view?usp=sharing"
  },
  {
    id: "highway-driving",
    title: "ہائی وے ڈرائیونگ (Highway Driving)",
    type: "install",
    typeLabel: "APK انسٹال کریں",
    genre: "ڈرائیونگ گیم",
    badge: "12.4 MB",
    bannerClass: "banner-highway",
    description: "ہلکا اور تیز اینڈرائیڈ ڈرائیونگ گیم APK — گوگل ڈرائیو سے آسانی سے انسٹال کریں۔",
    tags: ["اینڈرائیڈ APK", "12.4 MB", "گوگل ڈرائیو"],
    downloadUrl: "https://drive.google.com/uc?export=download&id=1qh0VH81lVMIxW3kksEYQhnh5HhInMvrg",
    driveUrl: "https://drive.google.com/file/d/1qh0VH81lVMIxW3kksEYQhnh5HhInMvrg/view?usp=sharing"
  }
];

function getGameSvg(id) {
  switch (id) {
    case "ludo-multiplayer":
      return `<svg viewBox="0 0 64 64" width="76" height="76" fill="none" stroke="currentColor" stroke-width="3"><rect x="12" y="12" width="40" height="40" rx="9"/><circle cx="24" cy="24" r="3.5" fill="currentColor"/><circle cx="40" cy="24" r="3.5" fill="currentColor"/><circle cx="32" cy="32" r="3.5" fill="currentColor"/><circle cx="24" cy="40" r="3.5" fill="currentColor"/><circle cx="40" cy="40" r="3.5" fill="currentColor"/></svg>`;
    case "deadshot":
      return `<svg viewBox="0 0 64 64" width="76" height="76" fill="none" stroke="currentColor" stroke-width="3"><circle cx="32" cy="32" r="20"/><circle cx="32" cy="32" r="6"/><line x1="32" y1="4" x2="32" y2="18"/><line x1="32" y1="46" x2="32" y2="60"/><line x1="4" y1="32" x2="18" y2="32"/><line x1="46" y1="32" x2="60" y2="32"/></svg>`;
    case "vice-city":
      return `<svg viewBox="0 0 64 64" width="76" height="76" fill="none" stroke="currentColor" stroke-width="3"><circle cx="32" cy="34" r="18"/><path d="M8 40h48M12 48h40M18 56h28"/></svg>`;
    case "project-igi":
      return `<svg viewBox="0 0 64 64" width="76" height="76" fill="none" stroke="currentColor" stroke-width="3"><path d="M32 8 12 16v16c0 13 9 21 20 26 11-5 20-13 20-26V16L32 8z"/><path d="M24 32h16M32 24v16"/></svg>`;
    case "gta-3":
      return `<svg viewBox="0 0 64 64" width="76" height="76" fill="none" stroke="currentColor" stroke-width="3"><rect x="10" y="20" width="44" height="28" rx="6"/><path d="M10 30h44M20 48v4M44 48v4"/></svg>`;
    case "bhagoo-meri-jan":
      return `<svg viewBox="0 0 64 64" width="76" height="76" fill="none" stroke="currentColor" stroke-width="3"><circle cx="38" cy="14" r="5"/><path d="M16 42l12-6 8-12 10 4 6 10M28 36l-8 18M36 24l6 16-4 14"/></svg>`;
    default:
      return `<svg viewBox="0 0 64 64" width="76" height="76" fill="none" stroke="currentColor" stroke-width="3"><path d="M20 56 26 8M44 56 38 8M32 14v8M32 30v8M32 46v8"/></svg>`;
  }
}

const gamesGrid = document.getElementById("gamesGrid");
const gameFilterChips = Array.from(document.querySelectorAll(".game-filter-chip"));
const gameModal = document.getElementById("gameModal");
const gameModalShell = document.getElementById("gameModalShell");
const gameModalTitle = document.getElementById("gameModalTitle");
const gameModalBadge = document.getElementById("gameModalBadge");
const gameIframe = document.getElementById("gameIframe");
const gameExternalLink = document.getElementById("gameExternalLink");
const gameIframeNotice = document.getElementById("gameIframeNotice");

let currentGameUrl = "";

function openGameModal(game) {
  currentGameUrl = game.playUrl;
  gameModalTitle.textContent = game.title;
  gameModalBadge.textContent = game.genre;
  gameExternalLink.href = game.playUrl;
  gameIframeNotice.innerHTML = game.openNote
    ? `${escapeHtml(game.openNote)} Use <strong>Open نیا ٹیب ↗</strong> if needed.`
    : `Playing <strong>${escapeHtml(game.title)}</strong> in browser. If it doesn’t load inside this box, click <strong>Open نیا ٹیب ↗</strong> above.`;
  gameIframe.src = game.playUrl;
  gameModal.hidden = false;
  showToast(`${game.title} کھل رہا ہے...`);
}

function closeGameModal() {
  gameModal.hidden = true;
  gameIframe.src = "about:blank";
  currentGameUrl = "";
  if (document.fullscreenElement) {
    document.exitFullscreen().catch(() => {});
  }
}

function renderGames(filter = "all") {
  if (!gamesGrid) return;
  const items = filter === "all"
    ? GAMES_LIST
    : GAMES_LIST.filter((g) => g.type === filter);

  gamesGrid.innerHTML = items.map((game) => {
    const isBrowser = game.type === "browser";
    const tagsHtml = game.tags
      .map((t) => `<span class="game-tag">${escapeHtml(t)}</span>`)
      .join("");

    const actionsHtml = isBrowser
      ? `
        <button type="button" class="game-btn-primary" data-play-id="${game.id}">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>
          <span>ابھی کھیلیں</span>
        </button>
        <a href="${game.playUrl}" target="_blank" rel="noopener noreferrer" class="game-btn-secondary" title="Open ${escapeHtml(game.title)} in new tab">
          نیا ٹیب ↗
        </a>
      `
      : `
        <a href="${game.downloadUrl}" target="_blank" rel="noopener noreferrer" class="game-btn-primary">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M12 3v12m0 0-4-4m4 4 4-4"/><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>
          <span>APK انسٹال کریں</span>
        </a>
        <a href="${game.driveUrl}" target="_blank" rel="noopener noreferrer" class="game-btn-secondary" title="Open Google Drive link">
          ڈرائیو ↗
        </a>
      `;

    return `
      <article class="game-card ${isBrowser ? "is-browser" : "is-install"}">
        <div class="game-banner ${game.bannerClass}">
          <div class="game-banner-bg-icon" aria-hidden="true">${getGameSvg(game.id)}</div>
          <div class="game-banner-top">
            <span class="game-type-badge">${isBrowser ? "● " : "⬇ "}${escapeHtml(game.typeLabel)}</span>
            <span class="game-size-badge">${escapeHtml(game.badge)}</span>
          </div>
          <div class="game-banner-title-wrap">
            <span class="game-genre">${escapeHtml(game.genre)}</span>
          </div>
        </div>
        <div class="game-body">
          <h3 class="game-title">${escapeHtml(game.title)}</h3>
          <p class="game-desc">${escapeHtml(game.description)}</p>
          <div class="game-tags">${tagsHtml}</div>
          <div class="game-actions">${actionsHtml}</div>
        </div>
      </article>
    `;
  }).join("");

  gamesGrid.querySelectorAll("[data-play-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = GAMES_LIST.find((g) => g.id === btn.dataset.playId);
      if (target) openGameModal(target);
    });
  });
}

gameFilterChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    gameFilterChips.forEach((c) => {
      const active = c === chip;
      c.classList.toggle("is-active", active);
      c.setAttribute("aria-selected", String(active));
    });
    renderGames(chip.dataset.gameFilter);
  });
});

document.getElementById("gameModalClose")?.addEventListener("click", closeGameModal);
gameModal?.addEventListener("click", (e) => {
  if (e.target === gameModal) closeGameModal();
});
document.getElementById("gameReloadBtn")?.addEventListener("click", () => {
  if (currentGameUrl) {
    gameIframe.src = currentGameUrl;
    showToast("گیم دوبارہ لوڈ ہو رہا ہے...");
  }
});
document.getElementById("gameFullscreenBtn")?.addEventListener("click", () => {
  if (!document.fullscreenElement) {
    gameModalShell.requestFullscreen?.().catch(() => {
      showToast("فل اسکرین کے لیے نیا ٹیب استعمال کریں۔");
    });
  } else {
    document.exitFullscreen?.().catch(() => {});
  }
});


// ================================================================
// "WANT'S YOUR OWN" — WHATSAPP INQUIRY LAUNCHER
// ================================================================
const ownInquiryForm = document.getElementById("ownInquiryForm");
if (ownInquiryForm) {
  ownInquiryForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("ownClientName").value.trim();
    const idea = document.getElementById("ownProjectIdea").value.trim();
    const parts = ["السلام علیکم! مجھے ساحل بھٹی جیسی اپنی کسٹم ویب سائٹ بنوانی ہے۔"];
    if (name) parts.push(`نام: ${name}`);
    if (idea) parts.push(`آئیڈیا: ${idea}`);
    const code = ["92", "320", "0455", "607"].join("");
    const waUrl = `https://wa.me/${code}?text=${encodeURIComponent(parts.join(" "))}`;
    window.open(waUrl, "_blank", "noopener,noreferrer");
    showToast("واٹس ایپ چیٹ کھل رہی ہے...");
  });
}

// ================================================================
// BOOTSTRAP
// ================================================================
renderLikeState();
renderBookmarkState();
renderComments();
renderClips("all");
renderGames("all");

const DRAWER_ITEMS = [
  { href: "index.html", label: "الرئيسية (نبذة وأرشيف)" },
  { href: "posts.html", label: "جميع التقارير والمنشورات" },
  { href: "post-details.html?id=post-101", label: "تفاصيل تقرير وتعليقات" },
  { href: "create-post.html", label: "إضافة تقرير جديد" },
  { href: "characters.html", label: "ملفات الشخصيات" },
  { href: "games.html", label: "أرشيف الأجزاء" },
  { href: "survey.html", label: "استطلاع رأي المجتمع" },
  { href: "profile.html", label: "البروفايل" },
  { href: "login.html", label: "تسجيل الدخول" },
  { href: "register.html", label: "إنشاء حساب" }
];

function safeEscape(value) {
  if (typeof escapeHTML === "function") return escapeHTML(value);
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function getCurrentPageName() {
  const path = window.location.pathname.split("/").pop();
  return path || "index.html";
}

function requireAuth(redirectTo = "login.html") {
  const user = typeof getCurrentUser === "function" ? getCurrentUser() : null;
  if (!user) {
    const current = encodeURIComponent(getCurrentPageName() + window.location.search);
    window.location.replace(`${redirectTo}?next=${current}`);
    return null;
  }
  return user;
}

function ensureDrawerElements() {
  let backdrop = document.getElementById("drawer-backdrop");
  let drawer = document.getElementById("side-drawer");
  const currentPage = getCurrentPageName();

  if (!backdrop) {
    backdrop = document.createElement("div");
    backdrop.id = "drawer-backdrop";
    backdrop.className = "drawer-backdrop";
    backdrop.setAttribute("aria-hidden", "true");
    document.body.appendChild(backdrop);
  }

  if (!drawer) {
    drawer = document.createElement("aside");
    drawer.id = "side-drawer";
    drawer.className = "side-drawer";
    drawer.setAttribute("aria-label", "قائمة الصفحات الفرعية");
    drawer.setAttribute("aria-hidden", "true");

    const linksHtml = DRAWER_ITEMS.map((item) => {
      const baseHref = item.href.split("?")[0];
      const active = baseHref === currentPage ? "active" : "";
      return `<a href="${item.href}" class="${active}">${safeEscape(item.label)}</a>`;
    }).join("");

    drawer.innerHTML = `
      <div class="drawer-header">
        <div>
          <div class="brand-title" style="font-size: 1.05rem;">R.E ARCHIVE</div>
          <small style="color: var(--text-muted);">جميع الصفحات الفرعية</small>
        </div>
        <button type="button" id="close-drawer-btn" class="btn-mini" aria-label="إغلاق القائمة">✕</button>
      </div>
      <nav class="drawer-links">${linksHtml}</nav>
    `;

    document.body.appendChild(drawer);
  }

  return { backdrop, drawer };
}

function toggleArchiveDrawer(forceOpen) {
  const { backdrop, drawer } = ensureDrawerElements();
  const shouldOpen =
    typeof forceOpen === "boolean" ? forceOpen : !drawer.classList.contains("is-open");

  requestAnimationFrame(() => {
    backdrop.classList.toggle("is-open", shouldOpen);
    drawer.classList.toggle("is-open", shouldOpen);
    backdrop.setAttribute("aria-hidden", String(!shouldOpen));
    drawer.setAttribute("aria-hidden", String(!shouldOpen));
  });
}

window.openArchiveDrawer = () => toggleArchiveDrawer(true);
window.closeArchiveDrawer = () => toggleArchiveDrawer(false);

if (!window.__reDrawerGlobalEvents) {
  window.__reDrawerGlobalEvents = true;

  document.addEventListener("click", (e) => {
    const openBtn = e.target.closest("#open-drawer-btn, #hero-drawer-btn, [data-open-drawer]");
    if (openBtn) {
      e.preventDefault();
      toggleArchiveDrawer(true);
      return;
    }

    if (
      e.target.id === "drawer-backdrop" ||
      e.target.closest("#close-drawer-btn, #smooth-close-drawer, #side-drawer .drawer-links a")
    ) {
      toggleArchiveDrawer(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") toggleArchiveDrawer(false);
  });
}

function renderLayoutChrome() {
  const user = typeof getCurrentUser === "function" ? getCurrentUser() : null;
  const headerEl = document.getElementById("site-header");
  const footerEl = document.getElementById("site-footer");

  ensureDrawerElements();

  if (headerEl) {
    headerEl.querySelectorAll(".sub-nav").forEach((nav) => nav.remove());

    const brandGroup = headerEl.querySelector(".brand-group");
    if (brandGroup && !document.getElementById("open-drawer-btn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "open-drawer-btn";
      btn.className = "menu-toggle-btn";
      btn.setAttribute("aria-label", "فتح القائمة الجانبية");
      btn.textContent = "☰ القوائم";
      brandGroup.prepend(btn);
    }

    const authSlot = document.getElementById("header-auth-slot");
    if (authSlot) {
      authSlot.innerHTML = user
        ? `
          <a href="profile.html" class="user-badge" title="${safeEscape(user.name)}">${safeEscape(user.name.slice(0, 1).toUpperCase())}</a>
          <button type="button" class="btn-mini" id="logout-btn">خروج</button>
        `
        : `
          <a href="login.html" class="btn-mini">دخول</a>
          <a href="register.html" class="btn-mini btn-mini-accent">حساب جديد</a>
        `;

      document.getElementById("logout-btn")?.addEventListener("click", () => {
        if (typeof clearCurrentUser === "function") clearCurrentUser();
        window.location.href = "login.html";
      });
    }

    const searchInput = document.getElementById("global-search");
    if (searchInput && !searchInput.dataset.bound) {
      searchInput.dataset.bound = "true";
      searchInput.addEventListener("keydown", (event) => {
        if (event.key === "Enter") {
          const q = searchInput.value.trim();
          window.location.href = q ? `posts.html?q=${encodeURIComponent(q)}` : "posts.html";
        }
      });
    }
  }

  if (footerEl) {
    footerEl.innerHTML = `
      <p>Resident Evil Archive Hub — مشروع تطوير الويب العملي (Flexbox · Grid · localStorage · sessionStorage)</p>
    `;
  }
}

document.addEventListener("DOMContentLoaded", renderLayoutChrome);
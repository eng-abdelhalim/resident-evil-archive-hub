const STORAGE_KEYS = {
  USERS: "re_users",
  POSTS: "re_posts",
  COMMENTS: "re_comments",
  SURVEY: "re_survey",
  CURRENT_USER: "re_current_user",
  LOADER_SHOWN: "re_loader_shown"
};

const DEFAULT_USERS = [
  {
    id: "usr-1",
    name: "Leon S. Kennedy",
    email: "leon@re-archive.local",
    password: "Password123",
    joinedAt: "2026-01-10"
  }
];

const DEFAULT_POSTS = [
  {
    id: "post-101",
    title: "تحليل أجواء مركز شرطة مدينة الراكون في RE2 Remake",
    category: "مراجعة",
    image: "img/re2.JPG",
    content: "الإضاءة المحدودة وإدارة الذخيرة في RPD تجعل كل ممر قراراً حاسماً. الأفضل الاحتفاظ بقنابل الفلاش لمواجهة التهديدات المباشرة داخل الممرات الضيقة.",
    authorName: "Leon S. Kennedy",
    authorEmail: "leon@re-archive.local",
    createdAt: "2026-02-14"
  },
  {
    id: "post-102",
    title: "دليل سريع لإدارة الحقيبة في Resident Evil 4",
    category: "دليل ألغاز",
    image: "img/re4.JPG",
    content: "ترتيب الأسلحة العلاجية في الزوايا وتفريغ العناصر غير الضرورية قبل الزعماء يقلل زمن التبديل أثناء الاشتباك.",
    authorName: "Leon S. Kennedy",
    authorEmail: "leon@re-archive.local",
    createdAt: "2026-02-20"
  },
  {
    id: "post-103",
    title: "لماذا تبقى ملفات أمبريلا مفتاح القصة؟",
    category: "نظرية",
    image: "img/um.JPG",
    content: "الوثائق والتقارير الجانبية لا تشرح الفيروس فقط، بل تكشف صراعات النفوذ داخل المختبرات وتمنح السلسلة ترابطاً واقعياً.",
    authorName: "Leon S. Kennedy",
    authorEmail: "leon@re-archive.local",
    createdAt: "2026-03-01"
  }
];

const DEFAULT_COMMENTS = [
  {
    id: "cmt-1",
    postId: "post-101",
    authorName: "Leon S. Kennedy",
    authorEmail: "leon@re-archive.local",
    text: "الضغط النفسي في الطابق الأرضي ممتاز جداً خاصة مع صوت الخطوات.",
    createdAt: "2026-02-15"
  }
];

function writeJSON(storage, key, value) {
  storage.setItem(key, JSON.stringify(value));
}

function initStorage() {
  try {
    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
      writeJSON(localStorage, STORAGE_KEYS.USERS, DEFAULT_USERS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.POSTS)) {
      writeJSON(localStorage, STORAGE_KEYS.POSTS, DEFAULT_POSTS);
    }
    if (!localStorage.getItem(STORAGE_KEYS.COMMENTS)) {
      writeJSON(localStorage, STORAGE_KEYS.COMMENTS, DEFAULT_COMMENTS);
    }
  } catch {
    // تجاهل في حال تعذر الوصول إلى التخزين المحلي
  }
}

function readJSON(storage, key, fallback) {
  try {
    const raw = storage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function getUsers() {
  return readJSON(localStorage, STORAGE_KEYS.USERS, []);
}

function saveUsers(users) {
  writeJSON(localStorage, STORAGE_KEYS.USERS, users);
}

function getPosts() {
  return readJSON(localStorage, STORAGE_KEYS.POSTS, []);
}

function savePosts(posts) {
  writeJSON(localStorage, STORAGE_KEYS.POSTS, posts);
}

function getComments() {
  return readJSON(localStorage, STORAGE_KEYS.COMMENTS, []);
}

function saveComments(comments) {
  writeJSON(localStorage, STORAGE_KEYS.COMMENTS, comments);
}

function getSurveyVote() {
  return readJSON(localStorage, STORAGE_KEYS.SURVEY, null);
}

function saveSurveyVote(voteData) {
  writeJSON(localStorage, STORAGE_KEYS.SURVEY, voteData);
}

function getCurrentUser() {
  return readJSON(sessionStorage, STORAGE_KEYS.CURRENT_USER, null);
}

function setCurrentUser(user) {
  writeJSON(sessionStorage, STORAGE_KEYS.CURRENT_USER, user);
}

function clearCurrentUser() {
  sessionStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
}

function hasLoaderShown() {
  return sessionStorage.getItem(STORAGE_KEYS.LOADER_SHOWN) === "true";
}

function markLoaderShown() {
  sessionStorage.setItem(STORAGE_KEYS.LOADER_SHOWN, "true");
}

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

initStorage();
(() => {
  "use strict";

  /* =====================================================================
     1. ISLANDS, RANKS, STICKERS & METADATA
     ===================================================================== */
  const ISLANDS = [
    {
      id: "vocab",
      name: "Đảo Từ Vựng",
      part: "R&W Part 1",
      emoji: "🗺️",
      theme: "theme-vocab",
      color: "#22B45E",
      desc: "Đọc gợi ý tiếng Anh chuẩn Flyers và đoán đúng danh từ, đồ vật, nghề nghiệp, địa điểm."
    },
    {
      id: "dialogue",
      name: "Đảo Hội Thoại",
      part: "R&W Part 2",
      emoji: "💬",
      theme: "theme-dialogue",
      color: "#F97316",
      desc: "Chọn câu trả lời tự nhiên nhất trong đoạn trò chuyện đời thường kiểu Anh."
    },
    {
      id: "grammar",
      name: "Đảo Ngữ Pháp",
      part: "R&W Parts 4–5",
      emoji: "📝",
      theme: "theme-grammar",
      color: "#2484F5",
      desc: "Chinh phục thì quá khứ, hiện tại hoàn thành, so sánh, mệnh đề quan hệ và giới từ."
    },
    {
      id: "listening",
      name: "Đảo Nghe Hiểu",
      part: "Listening 1–4",
      emoji: "🎧",
      theme: "theme-listening",
      color: "#7C5CFA",
      desc: "Nghe giọng đọc Anh-Anh có tốc độ chậm/vừa, luyện bắt từ khóa và tránh bẫy."
    },
    {
      id: "builder",
      name: "Đảo Ghép Câu",
      part: "Writing & Syntax",
      emoji: "🔤",
      theme: "theme-builder",
      color: "#F59E0B",
      desc: "Chạm xếp các thẻ từ thành câu A2 Flyers đúng trật tự S + V + O + thời gian/nơi chốn."
    },
    {
      id: "reading",
      name: "Đảo Đọc Hiểu",
      part: "R&W Parts 5 & 7",
      emoji: "🧩",
      theme: "theme-reading",
      color: "#0EA5A4",
      desc: "Đọc truyện ngắn phiêu lưu Flyers và tìm bằng chứng chính xác trong bài đọc."
    }
  ];
  const EXAM_SKILLS = [
    { id: "grade5", name: "Tiếng Anh Lớp 5", part: "GDPT 2018", emoji: "📘", color: "#2484F5" },
    { id: "grade6_clc", name: "Vào Lớp 6 CLC", part: "CLC Tuyển sinh", emoji: "🎓", color: "#7C5CFA" }
  ];
  const ALL_SKILLS = [...ISLANDS, ...EXAM_SKILLS];
  const ISLAND_MAP = Object.fromEntries(ALL_SKILLS.map(i => [i.id, i]));
  const VALID_SKILLS = new Set(ALL_SKILLS.map(i => i.id));
  const AVATARS = ["🦉", "🦊", "🐼", "🚀", "🐬", "🦁"];

  const RANKS = [
    { lv: 1, minXp: 0, title: "Tân Binh Flyers" },
    { lv: 2, minXp: 120, title: "Thám Hiểm Nhí" },
    { lv: 3, minXp: 280, title: "Hoa Tiêu Đảo" },
    { lv: 4, minXp: 480, title: "Kỵ Sĩ Từ Vựng" },
    { lv: 5, minXp: 720, title: "Bậc Thầy Ngữ Pháp" },
    { lv: 6, minXp: 1000, title: "Huyền Thoại A2 Flyers" }
  ];

  const STICKERS = [
    { id: "first_step", emoji: "🌱", name: "Bước Đầu Tiên", cond: "Hoàn thành lượt chơi đầu tiên" },
    { id: "streak_5", emoji: "🔥", name: "Chuỗi Lửa 5", cond: "Trả lời đúng 5 câu liên tiếp" },
    { id: "streak_10", emoji: "⚡", name: "Tia Chớp 10", cond: "Trả lời đúng 10 câu liên tiếp" },
    { id: "perfect_round", emoji: "💯", name: "Điểm Tuyệt Đối", cond: "Đạt 100% ở một lượt chơi" },
    { id: "vocab_fan", emoji: "🗺️", name: "Nhà Từ Điển", cond: "Trả lời đúng 8 câu Từ vựng" },
    { id: "dialogue_star", emoji: "💬", name: "Bạn Thân Xứ Anh", cond: "Trả lời đúng 6 câu Hội thoại" },
    { id: "grammar_pro", emoji: "📝", name: "Bác Học Ngữ Pháp", cond: "Trả lời đúng 8 câu Ngữ pháp" },
    { id: "ear_gold", emoji: "🎧", name: "Đôi Tai Vàng", cond: "Trả lời đúng 5 câu Nghe hiểu" },
    { id: "builder_ace", emoji: "🔤", name: "Kiến Trúc Sư Câu", cond: "Ghép đúng 5 câu ở Đảo Ghép Câu" },
    { id: "bookworm", emoji: "🧩", name: "Mọt Sách Flyers", cond: "Trả lời đúng 5 câu Đọc hiểu" },
    { id: "boss_win", emoji: "👑", name: "Vua Thử Thách", cond: "Hoàn thành Thử thách Tổng hợp >= 80%" },
    { id: "collector_50", emoji: "🌟", name: "Siêu Sao Chăm Chỉ", cond: "Đạt 50 ngôi sao ⭐" }
  ];

  /* =====================================================================
     2. STORAGE KEYS & STATE
     ===================================================================== */
  const STATE_KEY = "flyers_quest_online_state_v1";
  const BANK_KEY = "flyers_quest_online_bank_v1";
  const CUSTOM_KEY = "flyers_quest_online_custom_v1";
  const SYNC_KEY = "flyers_quest_online_sync_v1";

  function defaultState() {
    return {
      name: "Sâu",
      avatar: "🦉",
      stars: 0,
      xp: 0,
      streak: 0,
      bestStreak: 0,
      roundLen: 6,
      speechRate: 0.96,
      soundOn: true,
      unlockedStickers: [],
      skillStats: {
        vocab: { right: 0, total: 0, bestStars: 0 },
        dialogue: { right: 0, total: 0, bestStars: 0 },
        grammar: { right: 0, total: 0, bestStars: 0 },
        listening: { right: 0, total: 0, bestStars: 0 },
        builder: { right: 0, total: 0, bestStars: 0 },
        reading: { right: 0, total: 0, bestStars: 0 },
        grade5: { right: 0, total: 0, bestStars: 0 },
        grade6_clc: { right: 0, total: 0, bestStars: 0 }
      },
      mistakes: {},
      totalRounds: 0,
      bossWins: 0
    };
  }

  function defaultSyncConfig() {
    return {
      autoSync: true,
      intervalMinutes: 30,
      remoteUrl: "",
      version: "0.0.0",
      updatedAt: null,
      lastCheckedAt: null,
      lastHash: "",
      sourceLabel: "Mặc định (./data/manifest.json)",
      logs: []
    };
  }

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }
  function writeJson(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }

  let state = (() => {
    const def = defaultState();
    const saved = readJson(STATE_KEY, {});
    return {
      ...def,
      ...saved,
      skillStats: { ...def.skillStats, ...(saved.skillStats || {}) },
      mistakes: saved.mistakes || {},
      unlockedStickers: Array.isArray(saved.unlockedStickers) ? saved.unlockedStickers : []
    };
  })();

  let syncCfg = { ...defaultSyncConfig(), ...readJson(SYNC_KEY, {}) };
  let baseQuestions = readJson(BANK_KEY, []);
  let customQuestions = readJson(CUSTOM_KEY, []);
  let QUESTIONS = [];
  let syncTimerId = null;

  function saveState() { writeJson(STATE_KEY, state); }
  function saveSyncCfg() { writeJson(SYNC_KEY, syncCfg); }
  function saveBank() { writeJson(BANK_KEY, baseQuestions); }
  function saveCustom() { writeJson(CUSTOM_KEY, customQuestions); }

  function rebuildQuestions() {
    const map = new Map();
    for (const q of baseQuestions) map.set(q.id, { ...q, _isCustom: false });
    for (const q of customQuestions) map.set(q.id, { ...q, _isCustom: true });
    QUESTIONS = [...map.values()];
  }
  rebuildQuestions();

  function addSyncLog(msg) {
    const time = new Date().toLocaleString("vi-VN", { hour12: false });
    syncCfg.logs = [`[${time}] ${msg}`, ...(syncCfg.logs || [])].slice(0, 25);
    saveSyncCfg();
    renderSyncLog();
  }

  function simpleHash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return (h >>> 0).toString(16);
  }

  /* =====================================================================
     3. DATA VALIDATION, CSV PARSER & AUTO/MANUAL SYNC ENGINE
     ===================================================================== */
  function validateQuestion(raw, fallbackIndex) {
    if (!raw || typeof raw !== "object") return { ok: false, error: `Mục #${fallbackIndex + 1} không phải object hợp lệ.` };
    const id = String(raw.id || "").trim();
    const skill = String(raw.skill || "").trim().toLowerCase();
    if (!id) return { ok: false, error: `Mục #${fallbackIndex + 1} thiếu mã id.` };
    if (!VALID_SKILLS.has(skill)) return { ok: false, error: `${id}: skill '${skill}' không hợp lệ.` };

    const type = raw.type === "builder" || skill === "builder" ? "builder" : "mcq";
    const part = String(raw.part || ISLAND_MAP[skill].part).trim();
    const trans = String(raw.trans || "").trim();
    const why = String(raw.why || "").trim();
    const tip = String(raw.tip || "Đọc kỹ từ khóa trong câu hỏi trước khi chọn.").trim();
    const clue = String(raw.clue || "Chú ý thì động từ và từ khóa chính trong câu.").trim();
    const vocab = Array.isArray(raw.vocab) ? raw.vocab : [];

    if (!trans || !why) return { ok: false, error: `${id}: thiếu dịch nghĩa (trans) hoặc giải thích (why).` };

    if (type === "builder") {
      const tokens = Array.isArray(raw.tokens) ? raw.tokens.map(String) : [];
      const answerText = String(raw.answerText || tokens.join(" ")).trim();
      if (tokens.length < 3 || !answerText) return { ok: false, error: `${id}: thiếu tokens hoặc answerText cho câu ghép.` };
      return {
        ok: true,
        q: {
          id, skill: "builder", part, type: "builder",
          viPrompt: String(raw.viPrompt || trans),
          clue, tokens, answerText,
          extraTokens: Array.isArray(raw.extraTokens) ? raw.extraTokens.map(String) : [],
          trans, why,
          wrongReasons: raw.wrongReasons && typeof raw.wrongReasons === "object" ? raw.wrongReasons : { 0: "Kiểm tra lại trật tự Chủ ngữ + Động từ + Tân ngữ." },
          tip, vocab
        }
      };
    }

    // MCQ validation
    const options = Array.isArray(raw.options) ? raw.options.map(String).map(s => s.trim()) : [];
    const answer = Number(raw.answer);
    if (options.length !== 4 || options.some(o => !o)) {
      return { ok: false, error: `${id}: phải có đủ 4 đáp án A/B/C/D.` };
    }
    if (!Number.isInteger(answer) || answer < 0 || answer > 3) {
      return { ok: false, error: `${id}: chỉ số đáp án đúng (answer) phải từ 0 đến 3.` };
    }

    const q = {
      id, skill, part, type: "mcq",
      clue, options, answer,
      trans, why,
      wrongReasons: {},
      tip, vocab
    };
    if (Array.isArray(raw.optEmoji) && raw.optEmoji.length === 4) q.optEmoji = raw.optEmoji;
    if (raw.speakText) q.speakText = String(raw.speakText);

    const wr = raw.wrongReasons && typeof raw.wrongReasons === "object" ? raw.wrongReasons : {};
    for (let i = 0; i < 4; i++) {
      if (i !== answer) {
        q.wrongReasons[i] = String(wr[i] || `Không khớp với ngữ cảnh hoặc ngữ pháp của câu hỏi.`);
      }
    }

    if (skill === "grammar") {
      q.sentence = String(raw.sentence || raw.prompt || "").trim();
      if (!q.sentence.includes("___")) return { ok: false, error: `${id}: câu Ngữ pháp cần chứa chỗ trống '___'.` };
    } else if (skill === "dialogue") {
      q.speakerA = raw.speakerA && raw.speakerA.text
        ? raw.speakerA
        : { name: "Alex", ava: "👦", text: String(raw.prompt || "") };
      q.speakerB = raw.speakerB && raw.speakerB.name ? raw.speakerB : { name: "Ben", ava: "👧" };
      if (!q.speakerA.text) return { ok: false, error: `${id}: câu Hội thoại thiếu lời thoại A.` };
    } else if (skill === "listening") {
      q.prompt = String(raw.prompt || "").trim();
      q.audioScript = String(raw.audioScript || "").trim();
      if (!q.prompt || !q.audioScript) return { ok: false, error: `${id}: câu Nghe hiểu thiếu prompt hoặc audioScript.` };
    } else if (skill === "reading") {
      q.storyTitle = String(raw.storyTitle || "📖 Mini Story").trim();
      q.storyText = String(raw.storyText || "").trim();
      q.prompt = String(raw.prompt || "").trim();
      if (!q.storyText || !q.prompt) return { ok: false, error: `${id}: câu Đọc hiểu thiếu storyText hoặc prompt.` };
    } else {
      q.prompt = String(raw.prompt || "").trim();
      if (!q.prompt) return { ok: false, error: `${id}: thiếu đề bài (prompt).` };
    }
    return { ok: true, q };
  }

  function validateQuestionList(list) {
    const valid = [];
    const errors = [];
    const seen = new Set();
    list.forEach((raw, idx) => {
      const res = validateQuestion(raw, idx);
      if (!res.ok) errors.push(res.error);
      else if (seen.has(res.q.id)) errors.push(`Trùng mã ID '${res.q.id}' — đã bỏ qua bản lặp.`);
      else {
        seen.add(res.q.id);
        valid.push(res.q);
      }
    });
    return { valid, errors };
  }

  // RFC-4180 CSV parser (supports quoted fields, commas inside quotes, escaped quotes)
  function parseCsv(text) {
    const rows = [];
    let row = [];
    let cell = "";
    let inQuotes = false;
    for (let i = 0; i < text.length; i++) {
      const ch = text[i];
      const next = text[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') { cell += '"'; i++; }
        else if (ch === '"') inQuotes = false;
        else cell += ch;
      } else {
        if (ch === '"') inQuotes = true;
        else if (ch === ",") { row.push(cell); cell = ""; }
        else if (ch === "\n") { row.push(cell); rows.push(row); row = []; cell = ""; }
        else if (ch === "\r") { /* skip */ }
        else cell += ch;
      }
    }
    if (cell.length > 0 || row.length > 0) { row.push(cell); rows.push(row); }
    const nonEmpty = rows.filter(r => r.some(c => c.trim() !== ""));
    if (nonEmpty.length < 2) return [];
    const headers = nonEmpty[0].map(h => h.replace(/^\uFEFF/, "").trim());
    return nonEmpty.slice(1).map(cols => {
      const obj = {};
      headers.forEach((h, i) => { obj[h] = (cols[i] || "").trim(); });
      return csvRowToQuestion(obj);
    });
  }

  function csvRowToQuestion(r) {
    const skill = (r.skill || "vocab").toLowerCase();
    const ansRaw = (r.answer || "0").toUpperCase().trim();
    const ansMap = { A: 0, B: 1, C: 2, D: 3, "0": 0, "1": 1, "2": 2, "3": 3 };
    const answer = ansMap[ansRaw] !== undefined ? ansMap[ansRaw] : Number(ansRaw);
    const vocab = (r.vocab || "")
      .split(";")
      .map(pair => pair.trim())
      .filter(Boolean)
      .map(pair => {
        const [en, vi] = pair.split("=").map(s => (s || "").trim());
        return [en, vi || ""];
      })
      .filter(([en]) => en);

    const out = {
      id: r.id,
      skill,
      part: r.part || (ISLAND_MAP[skill] ? ISLAND_MAP[skill].part : ""),
      type: (r.type || (skill === "builder" ? "builder" : "mcq")).toLowerCase(),
      prompt: r.prompt,
      sentence: r.prompt,
      trans: r.trans,
      why: r.why,
      tip: r.tip,
      clue: r.clue,
      vocab,
      options: [r.optA, r.optB, r.optC, r.optD],
      answer,
      wrongReasons: {
        0: r.wrongA,
        1: r.wrongB,
        2: r.wrongC,
        3: r.wrongD
      }
    };
    if (skill === "listening") out.audioScript = r.audioScript;
    if (skill === "reading") {
      out.storyTitle = r.storyTitle;
      out.storyText = r.storyText;
    }
    if (skill === "dialogue") {
      out.speakerA = { name: r.speakerA || "Alex", ava: "👦", text: r.speakerAText || r.prompt };
      out.speakerB = { name: r.speakerB || "Ben", ava: "👧" };
    }
    if (out.type === "builder") {
      out.viPrompt = r.trans || r.prompt;
      out.tokens = (r.tokens || "").split("|").map(s => s.trim()).filter(Boolean);
      out.extraTokens = (r.extraTokens || "").split("|").map(s => s.trim()).filter(Boolean);
      out.answerText = out.tokens.join(" ");
    }
    return out;
  }

  function parseBankPayload(text, hintUrl = "") {
    const trimmed = text.trim();
    if (!trimmed) throw new Error("Dữ liệu trống.");
    const looksCsv = hintUrl.toLowerCase().includes("csv") || (!trimmed.startsWith("{") && !trimmed.startsWith("[") && trimmed.includes(","));
    if (looksCsv) {
      return {
        version: "csv-" + simpleHash(trimmed).slice(0, 6),
        updatedAt: new Date().toISOString(),
        questions: parseCsv(trimmed)
      };
    }
    const json = JSON.parse(trimmed);
    if (Array.isArray(json)) {
      return { version: "json-" + simpleHash(trimmed).slice(0, 6), updatedAt: new Date().toISOString(), questions: json };
    }
    if (json && Array.isArray(json.questions)) {
      return {
        version: String(json.version || "json-" + simpleHash(trimmed).slice(0, 6)),
        updatedAt: json.updatedAt || new Date().toISOString(),
        questions: json.questions
      };
    }
    throw new Error("Không đúng định dạng JSON ngân hàng câu hỏi (cần mảng [] hoặc object { questions: [] }).");
  }

  function setSyncPill(mode, text) {
    const pill = document.getElementById("btn-open-databank");
    const dot = document.getElementById("sync-dot");
    const lbl = document.getElementById("sync-label");
    if (!pill || !dot || !lbl) return;
    pill.className = "sync-pill" + (mode ? ` ${mode}` : "");
    dot.textContent = mode === "syncing" ? "🔄" : mode === "offline" ? "🟠" : mode === "error" ? "🔴" : "🟢";
    lbl.textContent = text;
  }

  function updateSyncBadge() {
    const total = QUESTIONS.length;
    const ver = syncCfg.version && syncCfg.version !== "0.0.0" ? `v${syncCfg.version}` : "cục bộ";
    if (!navigator.onLine) setSyncPill("offline", `${total} câu · Offline`);
    else setSyncPill("", `${total} câu · ${ver}`);
    const detail = document.getElementById("db-status-detail");
    if (detail) {
      const checked = syncCfg.lastCheckedAt ? new Date(syncCfg.lastCheckedAt).toLocaleString("vi-VN", { hour12: false }) : "chưa kiểm tra";
      detail.textContent = `Phiên bản: ${ver} · Tổng: ${total} câu (${baseQuestions.length} hệ thống + ${customQuestions.length} tự thêm) · Kiểm tra cuối: ${checked}`;
    }
    const dbCnt = document.getElementById("db-total-count");
    if (dbCnt) dbCnt.textContent = total;
  }

  async function syncFromSource(force = false) {
    const isCustomUrl = Boolean(syncCfg.remoteUrl && syncCfg.remoteUrl.trim());
    const bust = (url) => url + (url.includes("?") ? "&" : "?") + "t=" + Date.now();

    if (!navigator.onLine && QUESTIONS.length > 0) {
      updateSyncBadge();
      if (force) showToast("🟠 Đang offline — app vẫn chạy bình thường từ bản đã lưu trên iPad!");
      return { ok: false, offline: true };
    }

    setSyncPill("syncing", "Đang đồng bộ...");
    try {
      let dataUrl = syncCfg.remoteUrl.trim();
      let remoteVer = "";
      let remoteUpdated = "";

      if (!isCustomUrl) {
        // Default: check ./data/manifest.json first
        const mRes = await fetch(bust("./data/manifest.json"), { cache: "no-store" });
        if (!mRes.ok) throw new Error(`Không tải được manifest (HTTP ${mRes.status})`);
        const manifest = await mRes.json();
        remoteVer = String(manifest.version || "");
        remoteUpdated = String(manifest.updatedAt || "");
        dataUrl = manifest.dataUrl || "./data/questions.json";
        syncCfg.sourceLabel = "Mặc định (./data/manifest.json)";

        if (!force && QUESTIONS.length > 0 && remoteVer && remoteVer === syncCfg.version && baseQuestions.length === manifest.count) {
          syncCfg.lastCheckedAt = new Date().toISOString();
          saveSyncCfg();
          updateSyncBadge();
          return { ok: true, unchanged: true };
        }
      } else {
        syncCfg.sourceLabel = `Nguồn tùy chỉnh (${dataUrl.slice(0, 48)}...)`;
      }

      const dRes = await fetch(bust(dataUrl), { cache: "no-store" });
      if (!dRes.ok) throw new Error(`Không tải được dữ liệu (HTTP ${dRes.status})`);
      const rawText = await dRes.text();
      const newHash = simpleHash(rawText);

      if (!force && baseQuestions.length > 0 && newHash === syncCfg.lastHash && (!remoteVer || remoteVer === syncCfg.version)) {
        syncCfg.lastCheckedAt = new Date().toISOString();
        saveSyncCfg();
        updateSyncBadge();
        return { ok: true, unchanged: true };
      }

      const parsed = parseBankPayload(rawText, dataUrl);
      const { valid, errors } = validateQuestionList(parsed.questions);
      if (valid.length === 0) throw new Error("Không tìm thấy câu hỏi hợp lệ nào." + (errors[0] ? ` (${errors[0]})` : ""));

      const prevCount = baseQuestions.length;
      baseQuestions = valid;
      saveBank();
      rebuildQuestions();

      syncCfg.version = remoteVer || parsed.version;
      syncCfg.updatedAt = remoteUpdated || parsed.updatedAt;
      syncCfg.lastCheckedAt = new Date().toISOString();
      syncCfg.lastHash = newHash;
      saveSyncCfg();

      const diff = valid.length - prevCount;
      const diffTxt = prevCount === 0 ? `${valid.length} câu` : diff > 0 ? `+${diff} câu mới` : `${valid.length} câu`;
      addSyncLog(`✅ Đồng bộ thành công v${syncCfg.version} (${diffTxt}${errors.length ? `, bỏ qua ${errors.length} dòng lỗi` : ""}).`);
      updateSyncBadge();
      renderHome();
      if (force || prevCount > 0) {
        showToast(`✨ Đã cập nhật ngân hàng câu hỏi v${syncCfg.version} (${diffTxt})!`);
      }
      return { ok: true, count: valid.length, errors };
    } catch (err) {
      syncCfg.lastCheckedAt = new Date().toISOString();
      saveSyncCfg();
      const msg = err && err.message ? err.message : "Lỗi mạng hoặc định dạng";
      addSyncLog(`❌ Lỗi đồng bộ: ${msg}`);
      setSyncPill("error", `${QUESTIONS.length} câu · Lỗi sync`);
      if (force) showToast(`❌ Không đồng bộ được: ${msg}`);
      return { ok: false, error: msg };
    }
  }

  function scheduleAutoSync() {
    if (syncTimerId) clearInterval(syncTimerId);
    syncTimerId = null;
    if (syncCfg.autoSync && syncCfg.intervalMinutes > 0) {
      syncTimerId = setInterval(() => {
        if (navigator.onLine && !document.hidden) syncFromSource(false);
      }, syncCfg.intervalMinutes * 60 * 1000);
    }
  }

  function downloadFile(filename, content, mime) {
    const blob = new Blob([content], { type: mime });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function renderSyncLog() {
    const el = document.getElementById("db-sync-log");
    if (!el) return;
    el.innerHTML = (syncCfg.logs && syncCfg.logs.length)
      ? syncCfg.logs.map(l => `<div>${escapeHtml(l)}</div>`).join("")
      : "Chưa có bản ghi đồng bộ.";
  }

  function renderDataBankModal() {
    updateSyncBadge();
    renderSyncLog();
    const autoBtn = document.getElementById("btn-toggle-autosync");
    if (autoBtn) {
      autoBtn.textContent = syncCfg.autoSync ? "Đang BẬT" : "Đang TẮT";
      autoBtn.className = `btn btn-sm ${syncCfg.autoSync ? "btn-green" : "btn-white"}`;
    }
    const sel = document.getElementById("select-sync-interval");
    if (sel) sel.value = String(syncCfg.intervalMinutes);
    const urlInput = document.getElementById("input-remote-url");
    if (urlInput) urlInput.value = syncCfg.remoteUrl || "";
    renderBrowseList();
  }

  function renderBrowseList() {
    const listEl = document.getElementById("db-browse-list");
    if (!listEl) return;
    const kw = (document.getElementById("db-search")?.value || "").trim().toLowerCase();
    const sk = document.getElementById("db-filter-skill")?.value || "all";

    const filtered = QUESTIONS.filter(q => {
      if (sk !== "all" && q.skill !== sk) return false;
      if (!kw) return true;
      const hay = [
        q.id, q.prompt, q.sentence, q.viPrompt, q.trans, q.why,
        q.storyText, q.audioScript, q.speakerA?.text,
        ...(q.options || []), q.answerText
      ].filter(Boolean).join(" ").toLowerCase();
      return hay.includes(kw);
    });

    if (filtered.length === 0) {
      listEl.innerHTML = `<div style="text-align:center;padding:20px;color:var(--muted);font-weight:700;">Không tìm thấy câu hỏi phù hợp.</div>`;
      return;
    }

    listEl.innerHTML = filtered.slice(0, 120).map(q => {
      const isl = ISLAND_MAP[q.skill] || ISLANDS[0];
      const title = q.type === "builder" ? q.viPrompt : q.skill === "dialogue" ? q.speakerA.text : q.skill === "grammar" ? q.sentence : q.prompt;
      const ans = q.type === "builder" ? q.answerText : q.options[q.answer];
      return `
        <div class="db-list-item">
          <div style="min-width:0;flex:1;">
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
              <span class="pill pill-part" style="font-size:11px;padding:3px 9px;">${isl.emoji} ${isl.name}</span>
              <span style="font-size:11px;font-weight:800;color:var(--muted);">#${escapeHtml(q.id)}</span>
              ${q._isCustom ? `<span class="badge-custom">✨ Tự thêm</span>` : ""}
            </div>
            <div style="font-size:14px;font-weight:800;color:var(--ink);line-height:1.35;">${escapeHtml(title)}</div>
            <div style="font-size:13px;font-weight:700;color:var(--green-dark);margin-top:2px;">✅ ${escapeHtml(ans)}</div>
          </div>
          ${q._isCustom ? `<button class="btn btn-white btn-sm btn-del-custom" data-id="${escapeHtml(q.id)}" type="button" style="color:var(--coral-dark);">🗑️</button>` : ""}
        </div>`;
    }).join("");

    listEl.querySelectorAll(".btn-del-custom").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.id;
        customQuestions = customQuestions.filter(x => x.id !== id);
        saveCustom();
        rebuildQuestions();
        addSyncLog(`🗑️ Đã xóa câu tự thêm #${id}.`);
        renderDataBankModal();
        renderHome();
        showToast(`Đã xóa câu #${id}`);
      });
    });
  }

  /* =====================================================================
     4. SOUND EFFECTS (Web Audio API) & SPEECH (Web Speech API en-GB)
     ===================================================================== */
  let audioCtx = null;
  function getCtx() {
    try {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      }
      if (audioCtx && audioCtx.state === "suspended" && typeof audioCtx.resume === "function") {
        const p = audioCtx.resume();
        if (p && typeof p.catch === "function") p.catch(() => {});
      }
      return audioCtx;
    } catch { return null; }
  }
  function playTone(freq, start, dur, type = "sine", vol = 0.12) {
    if (!state.soundOn) return;
    try {
      const ctx = getCtx();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
      gain.gain.setValueAtTime(0.001, ctx.currentTime + start);
      gain.gain.exponentialRampToValueAtTime(vol, ctx.currentTime + start + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + dur + 0.02);
    } catch {}
  }
  const sfx = {
    tap() { playTone(520, 0, 0.06, "triangle", 0.07); },
    correct() {
      playTone(523.25, 0, 0.14, "triangle", 0.14);
      playTone(659.25, 0.09, 0.16, "triangle", 0.14);
      playTone(783.99, 0.18, 0.28, "triangle", 0.16);
    },
    wrong() {
      playTone(260, 0, 0.16, "sine", 0.12);
      playTone(215, 0.13, 0.24, "sine", 0.12);
    },
    win() { [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, i * 0.1, 0.28, "triangle", 0.14)); }
  };

  let preferredVoice = null;
  function pickEnglishVoice() {
    try {
      if (!("speechSynthesis" in window) || !window.speechSynthesis) return null;
      const voices = window.speechSynthesis.getVoices() || [];
      preferredVoice =
        voices.find(v => v.lang === "en-GB" && /serena|daniel|martha|kate|george|oliver/i.test(v.name)) ||
        voices.find(v => v.lang === "en-GB") ||
        voices.find(v => v.lang && v.lang.startsWith("en-")) ||
        null;
      return preferredVoice;
    } catch { return null; }
  }
  try {
    if ("speechSynthesis" in window && window.speechSynthesis) {
      pickEnglishVoice();
      window.speechSynthesis.onvoiceschanged = pickEnglishVoice;
    }
  } catch {}

  function stopSpeech() {
    try {
      if ("speechSynthesis" in window && window.speechSynthesis) window.speechSynthesis.cancel();
    } catch {}
    document.querySelectorAll(".sound-bars").forEach(el => el.classList.remove("playing"));
  }
  function speakText(text, customRate) {
    stopSpeech();
    if (!state.soundOn) {
      showToast("🔇 Đang tắt âm thanh — chạm nút loa ở góc trên để bật!");
      return;
    }
    try {
      if (!("speechSynthesis" in window) || !window.speechSynthesis || typeof SpeechSynthesisUtterance === "undefined") {
        showToast("Trình duyệt này chưa hỗ trợ đọc giọng nói. Bé có thể bấm Hiện chữ nhé!");
        return;
      }
      const u = new SpeechSynthesisUtterance(text);
      const voice = preferredVoice || pickEnglishVoice();
      if (voice) u.voice = voice;
      u.lang = voice ? voice.lang : "en-GB";
      u.rate = customRate || state.speechRate || 0.96;
      u.pitch = 1.04;
      const bars = document.querySelectorAll(".sound-bars");
      u.onstart = () => bars.forEach(el => el.classList.add("playing"));
      u.onend = () => bars.forEach(el => el.classList.remove("playing"));
      u.onerror = () => bars.forEach(el => el.classList.remove("playing"));
      window.speechSynthesis.speak(u);
    } catch {
      showToast("Không phát được âm thanh — bé thử bấm nút 'Hiện chữ' nhé!");
    }
  }

  /* =====================================================================
     5. CONFETTI, TOAST & HELPERS
     ===================================================================== */
  const confettiCanvas = document.getElementById("confetti-canvas");
  const cCtx = confettiCanvas && confettiCanvas.getContext ? confettiCanvas.getContext("2d") : null;
  let particles = [];
  let rafId = null;

  function launchConfetti(count = 46) {
    if (!cCtx || !confettiCanvas) return;
    try {
      const w = (confettiCanvas.width = window.innerWidth);
      const h = (confettiCanvas.height = window.innerHeight);
      const colors = ["#22B45E", "#F59E0B", "#2484F5", "#EF4444", "#7C5CFA", "#FACC15"];
      for (let i = 0; i < count; i++) {
        particles.push({
          x: w * 0.5 + (Math.random() - 0.5) * Math.min(360, w * 0.7),
          y: h * 0.34,
          vx: (Math.random() - 0.5) * 11,
          vy: -Math.random() * 10 - 3,
          size: Math.random() * 8 + 6,
          color: colors[i % colors.length],
          rot: Math.random() * Math.PI * 2,
          vr: (Math.random() - 0.5) * 0.25,
          life: 1
        });
      }
      if (!rafId) animateConfetti();
    } catch {}
  }
  function animateConfetti() {
    if (!cCtx || !confettiCanvas) return;
    cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    particles = particles.filter(p => p.life > 0.02);
    for (const p of particles) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.32;
      p.rot += p.vr;
      p.life -= 0.015;
      cCtx.save();
      cCtx.globalAlpha = Math.max(0, p.life);
      cCtx.translate(p.x, p.y);
      cCtx.rotate(p.rot);
      cCtx.fillStyle = p.color;
      cCtx.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * 0.66);
      cCtx.restore();
    }
    if (particles.length > 0) rafId = requestAnimationFrame(animateConfetti);
    else { rafId = null; cCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height); }
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2800);
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function escapeHtml(str) {
    return String(str).replace(/[&<>"']/g, m => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[m]);
  }
  function getRankInfo(xp) {
    let current = RANKS[0];
    let next = RANKS[1];
    for (let i = 0; i < RANKS.length; i++) {
      if (xp >= RANKS[i].minXp) {
        current = RANKS[i];
        next = RANKS[i + 1] || null;
      }
    }
    const pct = next ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100)) : 100;
    const label = next ? `${xp} / ${next.minXp} XP` : `${xp} XP (MAX!)`;
    return { current, next, pct, label };
  }
  function mistakeIds() {
    return Object.keys(state.mistakes).filter(id => QUESTIONS.some(q => q.id === id));
  }
  function unlockSticker(id) {
    if (!state.unlockedStickers.includes(id)) {
      state.unlockedStickers.push(id);
      session.newStickers.push(id);
    }
  }
  function checkStickers(roundPct) {
    if (state.totalRounds >= 1) unlockSticker("first_step");
    if (state.bestStreak >= 5) unlockSticker("streak_5");
    if (state.bestStreak >= 10) unlockSticker("streak_10");
    if (roundPct === 100 && session.queue.length >= 4) unlockSticker("perfect_round");
    if (state.skillStats.vocab.right >= 8) unlockSticker("vocab_fan");
    if (state.skillStats.dialogue.right >= 6) unlockSticker("dialogue_star");
    if (state.skillStats.grammar.right >= 8) unlockSticker("grammar_pro");
    if (state.skillStats.listening.right >= 5) unlockSticker("ear_gold");
    if (state.skillStats.builder.right >= 5) unlockSticker("builder_ace");
    if (state.skillStats.reading.right >= 5) unlockSticker("bookworm");
    if (state.bossWins >= 1) unlockSticker("boss_win");
    if (state.stars >= 50) unlockSticker("collector_50");
  }

  /* =====================================================================
     6. GAME SESSION & SCREENS
     ===================================================================== */
  let session = {
    mode: "vocab",
    queue: [],
    index: 0,
    right: 0,
    roundStars: 0,
    roundXp: 0,
    hearts: 3,
    useHearts: false,
    answered: false,
    hintUsed: false,
    eliminatedIndices: [],
    displayOptions: null,
    builderSelected: [],
    builderBank: [],
    newStickers: [],
    transcriptShown: false
  };

  function showScreen(id) {
    stopSpeech();
    if (id !== "screen-exam" && typeof stopExamTimer === "function") stopExamTimer();
    document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch { try { window.scrollTo(0, 0); } catch {} }
  }

  function renderTopBar() {
    const rank = getRankInfo(state.xp);
    document.getElementById("top-avatar").textContent = state.avatar;
    document.getElementById("top-name").textContent = state.name;
    document.getElementById("top-rank").textContent = `Lv.${rank.current.lv} · ${rank.current.title}`;
    document.getElementById("top-stars").textContent = state.stars;
    document.getElementById("top-streak").textContent = state.streak;
    document.getElementById("top-xp").textContent = state.xp;
    document.getElementById("btn-toggle-sound").textContent = state.soundOn ? "🔊" : "🔇";

    const mCount = mistakeIds().length;
    const badge = document.getElementById("mistake-badge");
    badge.style.display = mCount > 0 ? "grid" : "none";
    badge.textContent = mCount;
    updateSyncBadge();
  }

  function renderHome() {
    renderTopBar();
    const rank = getRankInfo(state.xp);
    document.getElementById("hero-greeting").textContent = `Chào ${state.name}! Sẵn sàng chinh phục Flyers chưa?`;
    document.getElementById("home-xp-fill").style.width = `${rank.pct}%`;
    document.getElementById("home-xp-label").textContent = rank.label;
    document.getElementById("total-bank-label").textContent = `${QUESTIONS.length} câu hỏi · Flyers + Lớp 5 + Lớp 6 CLC`;
    const g5Cnt = QUESTIONS.filter(q => q.skill === "grade5").length;
    const clcCnt = QUESTIONS.filter(q => q.skill === "grade6_clc").length;
    const g5Meta = document.getElementById("g5-bank-meta");
    const clcMeta = document.getElementById("clc-bank-meta");
    if (g5Meta) g5Meta.textContent = `📚 ${g5Cnt} câu hỏi`;
    if (clcMeta) clcMeta.textContent = `📚 ${clcCnt} câu hỏi`;

    const mCount = mistakeIds().length;
    const revBtn = document.getElementById("btn-start-review");
    if (mCount > 0) {
      revBtn.style.display = "inline-flex";
      document.getElementById("review-btn-count").textContent = mCount;
    } else {
      revBtn.style.display = "none";
    }

    const grid = document.getElementById("island-grid");
    grid.innerHTML = "";
    for (const isl of ISLANDS) {
      const st = state.skillStats[isl.id];
      const count = QUESTIONS.filter(q => q.skill === isl.id).length;
      const acc = st.total > 0 ? Math.round((st.right / st.total) * 100) : null;
      const starStr = "⭐".repeat(st.bestStars) + "☆".repeat(3 - st.bestStars);

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `island-card ${isl.theme}`;
      btn.innerHTML = `
        <div class="island-top">
          <div class="island-icon">${isl.emoji}</div>
          <span class="island-part">${isl.part}</span>
        </div>
        <h3 class="island-name">${isl.name}</h3>
        <p class="island-desc">${isl.desc}</p>
        <div class="island-foot">
          <span>${count} câu${acc !== null ? ` · Đúng ${acc}%` : " · Mới!"}</span>
          <span class="island-stars">${starStr}</span>
        </div>`;
      btn.addEventListener("click", () => { sfx.tap(); startRound(isl.id); });
      grid.appendChild(btn);
    }

    document.getElementById("home-sticker-preview").innerHTML = STICKERS.slice(0, 6).map(sk => {
      const has = state.unlockedStickers.includes(sk.id);
      return `<div class="mini-sticker ${has ? "" : "locked"}" title="${escapeHtml(sk.name)}">${sk.emoji}</div>`;
    }).join("");

    document.querySelectorAll(".round-len-btn").forEach(b => {
      b.className = `btn btn-sm round-len-btn ${Number(b.dataset.len) === state.roundLen ? "btn-blue" : "btn-white"}`;
    });
    document.querySelectorAll(".speed-btn").forEach(b => {
      b.className = `btn btn-sm speed-btn ${Math.abs(Number(b.dataset.speed) - state.speechRate) < 0.02 ? "btn-plum" : "btn-white"}`;
    });
  }

  function startRound(mode) {
    if (QUESTIONS.length === 0) {
      showToast("Chưa có câu hỏi! Mở Ngân hàng đề để đồng bộ ngay.");
      return;
    }
    let pool = [];
    let useHearts = false;
    if (mode === "boss") {
      pool = shuffle(QUESTIONS).slice(0, Math.min(10, QUESTIONS.length));
      useHearts = true;
    } else if (mode === "review") {
      const ids = mistakeIds();
      pool = shuffle(QUESTIONS.filter(q => ids.includes(q.id))).slice(0, Math.min(10, ids.length));
      if (pool.length === 0) {
        showToast("Tuyệt vời! Bé chưa có câu sai nào để ôn!");
        return;
      }
    } else {
      const allIsland = QUESTIONS.filter(q => q.skill === mode);
      if (allIsland.length === 0) {
        showToast("Hòn đảo này chưa có câu hỏi — hãy thêm hoặc cập nhật ngân hàng đề!");
        return;
      }
      pool = shuffle(allIsland).slice(0, Math.min(state.roundLen, allIsland.length));
    }

    session = {
      mode, queue: pool, index: 0, right: 0, roundStars: 0, roundXp: 0,
      hearts: 3, useHearts, answered: false, hintUsed: false,
      eliminatedIndices: [], displayOptions: null, builderSelected: [],
      builderBank: [], newStickers: [], transcriptShown: false
    };
    showScreen("screen-play");
    renderCurrentQuestion();
  }

  function renderCurrentQuestion() {
    stopSpeech();
    const q = session.queue[session.index];
    session.answered = false;
    session.hintUsed = false;
    session.eliminatedIndices = [];
    session.transcriptShown = false;

    const isl = ISLAND_MAP[q.skill] || ISLANDS[0];
    document.getElementById("play-island-title").textContent = session.mode === "boss"
      ? "🚀 Thử thách Tổng hợp"
      : session.mode === "review"
        ? "📓 Ôn lại câu sai"
        : `${isl.emoji} ${isl.name}`;

    const total = session.queue.length;
    document.getElementById("play-progress-count").textContent = `${session.index + 1} / ${total}`;
    document.getElementById("play-progress-fill").style.width = `${Math.round((session.index / total) * 100)}%`;
    document.getElementById("play-round-stars").textContent = session.roundStars;

    const heartsEl = document.getElementById("play-hearts");
    if (session.useHearts) {
      heartsEl.style.display = "inline-flex";
      heartsEl.textContent = "❤️".repeat(Math.max(0, session.hearts)) + "🤍".repeat(Math.max(0, 3 - session.hearts));
    } else {
      heartsEl.style.display = "none";
    }

    document.getElementById("q-skill-pill").textContent = `${(isl || ISLANDS[0]).emoji} ${(isl || ISLANDS[0]).name.replace("Đảo ", "")}`;
    document.getElementById("q-part-pill").textContent = q.part;
    document.getElementById("q-review-pill").style.display = state.mistakes[q.id] ? "inline-flex" : "none";

    const hintBtn = document.getElementById("btn-hint");
    hintBtn.disabled = false;
    hintBtn.textContent = "💡 Gợi ý";
    document.getElementById("hint-banner").style.display = "none";
    document.getElementById("explanation-slot").innerHTML = "";
    document.getElementById("btn-speak-q").style.display = q.skill === "listening" ? "none" : "inline-flex";

    const inst = document.getElementById("q-instruction");
    const body = document.getElementById("q-body");
    const inter = document.getElementById("q-interaction");
    body.innerHTML = "";
    inter.innerHTML = "";

    if (q.skill === "vocab") {
      inst.textContent = "Đọc lời giải thích và chọn từ vựng Flyers chính xác:";
      body.innerHTML = `<div class="q-prompt"><p class="q-main-text">“${escapeHtml(q.prompt)}”</p></div>`;
    } else if (q.skill === "grade5") {
      inst.textContent = "Câu hỏi Tiếng Anh Lớp 5 (Global Success · CT mới 2018):";
      body.innerHTML = `<div class="q-prompt"><p class="q-main-text">${escapeHtml(q.prompt)}</p></div>`;
    } else if (q.skill === "grade6_clc") {
      inst.textContent = "Câu hỏi phân hóa Thi vào Lớp 6 Trường Chất Lượng Cao:";
      body.innerHTML = `<div class="q-prompt"><p class="q-main-text">${escapeHtml(q.prompt)}</p></div>`;
    } else if (q.skill === "dialogue") {
      inst.textContent = "Chọn câu trả lời tự nhiên nhất để hoàn thành đoạn hội thoại:";
      body.innerHTML = `
        <div class="q-prompt">
          <div class="dialogue-box">
            <div class="bubble">
              <div class="speaker-ava" style="background:#FFF1DA">${escapeHtml(q.speakerA.ava || "👦")}</div>
              <div>
                <div class="speaker-name">${escapeHtml(q.speakerA.name)}</div>
                <div class="bubble-body">${escapeHtml(q.speakerA.text)}</div>
              </div>
            </div>
            <div class="bubble right">
              <div class="speaker-ava" style="background:#DCEEFF">${escapeHtml(q.speakerB.ava || "👧")}</div>
              <div>
                <div class="speaker-name" style="text-align:right">${escapeHtml(q.speakerB.name)}</div>
                <div class="bubble-body" id="dialogue-reply-slot">❓ Chọn câu đáp bên dưới...</div>
              </div>
            </div>
          </div>
        </div>`;
    } else if (q.skill === "grammar") {
      inst.textContent = "Chọn đáp án ngữ pháp đúng để điền vào chỗ trống:";
      const htmlSent = escapeHtml(q.sentence).replace("___", `<span class="q-blank" id="grammar-blank">______</span>`);
      body.innerHTML = `<div class="q-prompt"><p class="q-main-text">${htmlSent}</p></div>`;
    } else if (q.skill === "listening") {
      inst.textContent = "Bấm nghe đoạn tiếng Anh-Anh (có thể nghe lại nhiều lần) rồi chọn đáp án đúng:";
      body.innerHTML = `
        <div class="audio-panel">
          <button class="btn btn-plum" id="btn-audio-play" type="button">🔊 Nghe đoạn hội thoại</button>
          <button class="btn btn-white btn-sm" id="btn-audio-slow" type="button">🐢 Nghe chậm</button>
          <button class="btn btn-white btn-sm" id="btn-audio-sub" type="button">👁 Hiện chữ</button>
          <div class="sound-bars" aria-hidden="true"><span></span><span></span><span></span><span></span><span></span></div>
          <div class="audio-note">Giọng chuẩn Anh-Anh (en-GB) · Khuyên bé nghe ít nhất 2 lần trước khi mở chữ!</div>
          <div class="transcript-box" id="audio-transcript" style="display:none">${escapeHtml(q.audioScript)}</div>
        </div>
        <div class="q-prompt"><p class="q-main-text">${escapeHtml(q.prompt)}</p></div>`;
      document.getElementById("btn-audio-play").addEventListener("click", () => speakText(q.audioScript, state.speechRate));
      document.getElementById("btn-audio-slow").addEventListener("click", () => speakText(q.audioScript, 0.72));
      document.getElementById("btn-audio-sub").addEventListener("click", (e) => {
        session.transcriptShown = !session.transcriptShown;
        document.getElementById("audio-transcript").style.display = session.transcriptShown ? "block" : "none";
        e.currentTarget.textContent = session.transcriptShown ? "🙈 Ẩn chữ" : "👁 Hiện chữ";
      });
    } else if (q.skill === "reading") {
      inst.textContent = "Đọc kỹ câu chuyện ngắn và chọn đáp án đúng dựa trên thông tin trong bài:";
      body.innerHTML = `
        <div class="story-box">
          <h4 class="story-title">${escapeHtml(q.storyTitle)}</h4>
          <p class="story-text">${escapeHtml(q.storyText)}</p>
        </div>
        <div class="q-prompt"><p class="q-main-text">${escapeHtml(q.prompt)}</p></div>`;
    } else if (q.type === "builder") {
      inst.textContent = "Chạm vào các thẻ từ để ghép thành câu tiếng Anh đúng ngữ pháp (có thẻ bẫy!):";
      body.innerHTML = `
        <div class="q-prompt" style="background:#FFF8E6;border-color:#F8D886;">
          <div style="font-size:13px;font-weight:900;color:#A16207;margin-bottom:4px;">🇻🇳 NGHĨA CÂU CẦN GHÉP</div>
          <p class="q-main-text">“${escapeHtml(q.viPrompt)}”</p>
        </div>`;
    }

    if (q.type === "mcq") {
      const letters = ["A", "B", "C", "D"];
      const keepOrder = new Set(["l02", "l06", "l09"]);
      const order = keepOrder.has(q.id) ? [0, 1, 2, 3] : shuffle([0, 1, 2, 3]);
      session.displayOptions = order.map(origIdx => ({
        origIdx,
        text: q.options[origIdx],
        emoji: q.optEmoji && q.optEmoji[origIdx] ? q.optEmoji[origIdx] : ""
      }));
      const grid = document.createElement("div");
      grid.className = "options-grid";
      session.displayOptions.forEach((item, displayIdx) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "opt-btn";
        b.dataset.idx = item.origIdx;
        const em = item.emoji ? `<span class="opt-emoji">${item.emoji}</span>` : "";
        b.innerHTML = `<span class="opt-key">${letters[displayIdx]}</span><span class="opt-text">${escapeHtml(item.text)}</span>${em}`;
        b.addEventListener("click", () => handleMcqAnswer(item.origIdx));
        grid.appendChild(b);
      });
      inter.appendChild(grid);
    } else if (q.type === "builder") {
      session.builderBank = shuffle([...q.tokens, ...(q.extraTokens || [])]).map((text, i) => ({ id: i, text, used: false }));
      session.builderSelected = [];
      inter.innerHTML = `
        <div class="builder-tray" id="builder-tray"></div>
        <div class="builder-bank" id="builder-bank"></div>
        <div class="builder-controls">
          <button class="btn btn-green" id="btn-builder-check" type="button" disabled>✓ Kiểm tra câu</button>
          <button class="btn btn-white btn-sm" id="btn-builder-clear" type="button">↺ Xếp lại</button>
        </div>`;
      renderBuilder();
      document.getElementById("btn-builder-clear").addEventListener("click", () => {
        if (session.answered) return;
        sfx.tap();
        session.builderSelected = [];
        session.builderBank.forEach(t => (t.used = false));
        renderBuilder();
      });
      document.getElementById("btn-builder-check").addEventListener("click", handleBuilderCheck);
    }
  }

  function renderBuilder() {
    const tray = document.getElementById("builder-tray");
    const bank = document.getElementById("builder-bank");
    const checkBtn = document.getElementById("btn-builder-check");
    if (!tray || !bank) return;
    tray.innerHTML = "";
    if (session.builderSelected.length === 0) {
      tray.innerHTML = `<span class="tray-placeholder">Chạm các từ bên dưới để xếp câu vào đây...</span>`;
    } else {
      session.builderSelected.forEach((tok, pos) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "word-chip in-tray";
        btn.textContent = tok.text;
        btn.disabled = session.answered;
        btn.addEventListener("click", () => {
          if (session.answered) return;
          sfx.tap();
          session.builderSelected.splice(pos, 1);
          const orig = session.builderBank.find(b => b.id === tok.id);
          if (orig) orig.used = false;
          renderBuilder();
        });
        tray.appendChild(btn);
      });
    }
    bank.innerHTML = "";
    session.builderBank.forEach(tok => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `word-chip ${tok.used ? "ghost" : ""}`;
      btn.textContent = tok.text;
      btn.disabled = session.answered || tok.used;
      btn.addEventListener("click", () => {
        if (session.answered || tok.used) return;
        sfx.tap();
        tok.used = true;
        session.builderSelected.push({ id: tok.id, text: tok.text });
        renderBuilder();
      });
      bank.appendChild(btn);
    });
    checkBtn.disabled = session.answered || session.builderSelected.length < 3;
  }

  function recordResult(q, isCorrect) {
    if (!state.skillStats[q.skill]) state.skillStats[q.skill] = { right: 0, total: 0, bestStars: 0 };
    const st = state.skillStats[q.skill];
    st.total += 1;
    if (isCorrect) {
      st.right += 1;
      session.right += 1;
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;
      const earnedXp = (session.hintUsed ? 10 : 15) + (state.streak >= 3 ? 5 : 0);
      state.xp += earnedXp;
      session.roundXp += earnedXp;
      const earnedStars = session.hintUsed ? 1 : 2;
      state.stars += earnedStars;
      session.roundStars += earnedStars;
      if (state.mistakes[q.id]) {
        state.mistakes[q.id].streakRight = (state.mistakes[q.id].streakRight || 0) + 1;
        if (state.mistakes[q.id].streakRight >= 2) {
          delete state.mistakes[q.id];
          showToast("🎉 Tuyệt vời! Câu này đã tốt nghiệp khỏi Sổ tay câu sai!");
        }
      }
      sfx.correct();
      launchConfetti(state.streak >= 3 ? 65 : 32);
    } else {
      state.streak = 0;
      state.xp += 3;
      session.roundXp += 3;
      if (session.useHearts) session.hearts = Math.max(0, session.hearts - 1);
      state.mistakes[q.id] = {
        count: ((state.mistakes[q.id] && state.mistakes[q.id].count) || 0) + 1,
        streakRight: 0
      };
      sfx.wrong();
    }
    saveState();
    renderTopBar();
    document.getElementById("play-round-stars").textContent = session.roundStars;
    if (session.useHearts) {
      document.getElementById("play-hearts").textContent =
        "❤️".repeat(Math.max(0, session.hearts)) + "🤍".repeat(Math.max(0, 3 - session.hearts));
    }
  }

  function handleMcqAnswer(selectedOrigIdx) {
    if (session.answered) return;
    session.answered = true;
    const q = session.queue[session.index];
    const isCorrect = selectedOrigIdx === q.answer;
    document.querySelectorAll(".opt-btn").forEach(btn => {
      const i = Number(btn.dataset.idx);
      btn.disabled = true;
      if (i === q.answer) btn.classList.add("correct");
      else if (i === selectedOrigIdx && !isCorrect) btn.classList.add("wrong");
      else btn.classList.add("dimmed");
    });
    if (q.skill === "grammar") {
      const bl = document.getElementById("grammar-blank");
      if (bl) { bl.textContent = q.options[q.answer]; bl.classList.add(isCorrect ? "filled-ok" : "filled-bad"); }
    }
    if (q.skill === "dialogue") {
      const slot = document.getElementById("dialogue-reply-slot");
      if (slot) {
        slot.textContent = q.options[q.answer];
        slot.style.borderColor = isCorrect ? "#22B45E" : "#EF4444";
        slot.style.background = isCorrect ? "#E7F9EE" : "#FEECEC";
      }
    }
    if (q.skill === "listening") {
      const tr = document.getElementById("audio-transcript");
      if (tr) tr.style.display = "block";
    }
    document.getElementById("btn-hint").disabled = true;
    recordResult(q, isCorrect);
    renderExplanation(q, isCorrect, q.options[selectedOrigIdx]);
  }

  function handleBuilderCheck() {
    if (session.answered) return;
    session.answered = true;
    const q = session.queue[session.index];
    const built = session.builderSelected.map(t => t.text).join(" ").trim();
    const isCorrect = built.toLowerCase() === q.answerText.toLowerCase();
    const tray = document.getElementById("builder-tray");
    if (tray) tray.classList.add(isCorrect ? "ok" : "bad");
    renderBuilder();
    document.getElementById("btn-hint").disabled = true;
    recordResult(q, isCorrect);
    renderExplanation(q, isCorrect, built);
  }

  function renderExplanation(q, isCorrect, userChoiceText) {
    const slot = document.getElementById("explanation-slot");
    const letters = ["A", "B", "C", "D"];
    let wrongHtml = "";
    if (q.type === "mcq") {
      const list = session.displayOptions || q.options.map((t, i) => ({ origIdx: i, text: t }));
      const items = list.map((item, displayIdx) => {
        if (item.origIdx === q.answer) return "";
        const reason = (q.wrongReasons && q.wrongReasons[item.origIdx]) || "";
        if (!reason) return "";
        return `<div class="distractor-item">❌ <b>${letters[displayIdx]}. ${escapeHtml(item.text)}</b>: ${reason}</div>`;
      }).join("");
      wrongHtml = `
        <div class="exp-block exp-wrong-list full">
          <div class="exp-block-label">🔍 Soi từng đáp án sai (Vì sao không chọn?)</div>
          <div class="distractor-grid">${items}</div>
        </div>`;
    } else {
      const items = Object.keys(q.wrongReasons || {}).map(k => `<div class="distractor-item">⚠️ ${q.wrongReasons[k]}</div>`).join("");
      wrongHtml = `
        <div class="exp-block exp-wrong-list full">
          <div class="exp-block-label">🔍 Lưu ý tránh lỗi thường gặp</div>
          <div class="distractor-grid">${items}</div>
        </div>`;
    }
    const vocabHtml = (q.vocab || []).map(([en, vi]) => `
      <button class="vocab-chip" type="button" data-word="${escapeHtml(en)}">
        🔊 <span>${escapeHtml(en)}</span> <span class="vi">(${escapeHtml(vi)})</span>
      </button>`).join("");
    const correctLine = q.type === "builder" ? q.answerText : q.skill === "grammar" ? q.sentence.replace("___", q.options[q.answer]) : `${q.options[q.answer]}`;
    const speakLine = q.speakText || (q.type === "builder" ? q.answerText : q.options[q.answer]);
    const isLast = session.index >= session.queue.length - 1 || (session.useHearts && session.hearts <= 0);
    const heading = isCorrect
      ? ["Xuất sắc lắm!", "Chuẩn không cần chỉnh!", "Quá siêu đẳng!", "Thông minh tuyệt vời!"][Math.floor(Math.random() * 4)]
      : ["Chưa đúng rồi — xem bí kíp nhé!", "Suýt nữa thôi! Mình học kỹ câu này nha!", "Không sao đâu, sai để nhớ siêu lâu!"][Math.floor(Math.random() * 3)];
    const subText = isCorrect
      ? `+${session.hintUsed ? 10 : 15}${state.streak >= 3 ? " + 5 thưởng chuỗi 🔥" : ""} XP · +${session.hintUsed ? 1 : 2} ⭐`
      : `Đáp án của bé: "${userChoiceText}" → Xem ngay lý do bên dưới nhé! (+3 XP chăm chỉ đọc bài)`;

    slot.innerHTML = `
      <div class="exp-card ${isCorrect ? "is-correct" : "is-wrong"}">
        <div class="exp-header">
          <div class="exp-verdict">
            <div class="verdict-icon">${isCorrect ? "🎉" : "🦉"}</div>
            <div>
              <h3 class="verdict-title">${heading}</h3>
              <p class="verdict-sub">${escapeHtml(subText)}</p>
            </div>
          </div>
          <button class="btn btn-blue btn-sm" id="btn-speak-correct" type="button">🔊 Nghe câu đúng</button>
        </div>
        <div class="exp-grid">
          <div class="exp-block exp-trans">
            <div class="exp-block-label">🇻🇳 Đáp án chuẩn &amp; Dịch nghĩa</div>
            <div>${escapeHtml(q.trans)}</div>
            <div class="correct-sentence-pill">✅ ${escapeHtml(correctLine)}</div>
          </div>
          <div class="exp-block exp-why">
            <div class="exp-block-label">✅ Vì sao đáp án này đúng?</div>
            <div>${q.why}</div>
          </div>
          ${wrongHtml}
          <div class="exp-block exp-tip">
            <div class="exp-block-label">💡 Mẹo nhớ thi Cambridge Flyers</div>
            <div>${q.tip}</div>
          </div>
          <div class="exp-block exp-vocab">
            <div class="exp-block-label">📚 Từ vựng đính kèm (Chạm để nghe)</div>
            <div class="vocab-chips">${vocabHtml || "<span style='color:var(--muted);font-size:13px;'>Chưa có từ vựng bổ sung</span>"}</div>
          </div>
        </div>
        <div class="exp-footer">
          <span style="font-size:13px;font-weight:700;color:var(--muted);">
            ${!isCorrect ? "📌 Câu này đã được lưu vào Sổ tay câu sai để bé ôn lại sau." : "🌟 Đọc xong mẹo nhớ rồi bấm tiếp nhé!"}
          </span>
          <button class="btn ${isLast ? "btn-sun" : "btn-green"}" id="btn-next-q" type="button">
            ${isLast ? "🏁 Xem kết quả lượt chơi" : "Câu tiếp theo →"}
          </button>
        </div>
      </div>`;
    document.getElementById("btn-speak-correct").addEventListener("click", () => speakText(speakLine, state.speechRate));
    slot.querySelectorAll(".vocab-chip").forEach(chip => chip.addEventListener("click", () => speakText(chip.dataset.word, 0.88)));
    document.getElementById("btn-next-q").addEventListener("click", () => {
      sfx.tap();
      if (isLast) finishRound();
      else {
        session.index += 1;
        renderCurrentQuestion();
        try { window.scrollTo({ top: 0, behavior: "smooth" }); } catch {}
      }
    });
    setTimeout(() => { try { slot.scrollIntoView({ behavior: "smooth", block: "nearest" }); } catch {} }, 80);
  }

  function finishRound() {
    stopSpeech();
    const total = session.queue.length;
    const pct = total > 0 ? Math.round((session.right / total) * 100) : 0;
    const starsBadge = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 40 ? 1 : 0;
    state.totalRounds += 1;
    if (session.mode === "boss" && pct >= 80) state.bossWins += 1;
    if (ISLAND_MAP[session.mode] && starsBadge > state.skillStats[session.mode].bestStars) {
      state.skillStats[session.mode].bestStars = starsBadge;
    }
    checkStickers(pct);
    saveState();
    renderTopBar();
    showScreen("screen-result");
    sfx.win();
    if (pct >= 70) launchConfetti(85);

    document.getElementById("res-trophy").textContent = pct >= 90 ? "🏆" : pct >= 70 ? "🥇" : pct >= 40 ? "🎖️" : "💪";
    document.getElementById("res-title").textContent =
      pct === 100 ? "Tuyệt đối 100%! Nhà Vô Địch Flyers!"
      : pct >= 80 ? "Giỏi lắm bé ơi!"
      : pct >= 50 ? "Làm rất tốt, cố thêm chút nữa nhé!"
      : "Không sao! Đọc Sổ tay câu sai để mạnh hơn nha!";
    document.getElementById("res-subtitle").textContent =
      session.useHearts && session.hearts <= 0
        ? `Hết tim ở câu ${session.index + 1}/${total}, nhưng bé đã học thêm rất nhiều bí kíp mới!`
        : `Bé đã hoàn thành ${total} câu hỏi và đọc kỹ các giải thích cặn kẽ.`;
    document.getElementById("res-stars").textContent = "⭐".repeat(starsBadge) + "☆".repeat(3 - starsBadge);
    document.getElementById("res-acc").textContent = `${pct}%`;
    document.getElementById("res-score").textContent = `${session.right}/${total}`;
    document.getElementById("res-xp").textContent = `+${session.roundXp}`;

    const nsBox = document.getElementById("res-new-stickers");
    if (session.newStickers.length > 0) {
      nsBox.style.display = "block";
      nsBox.innerHTML = `<div style="font-size:14px;font-weight:900;color:#9A5A00;margin-bottom:6px;">🎁 Mở khóa Huy hiệu mới!</div>` +
        session.newStickers.map(id => {
          const sk = STICKERS.find(s => s.id === id);
          return sk ? `<span style="display:inline-flex;align-items:center;gap:6px;background:#fff;padding:6px 12px;border-radius:999px;border:2px solid #F7D47A;margin:4px;font-weight:800;">${sk.emoji} ${escapeHtml(sk.name)}</span>` : "";
        }).join("");
    } else {
      nsBox.style.display = "none";
    }
    document.getElementById("btn-res-review").style.display = mistakeIds().length > 0 ? "inline-flex" : "none";
  }

  /* =====================================================================
     7. MODALS & EVENT WIRING
     ===================================================================== */
  function openModal(id) { sfx.tap(); document.getElementById(id).classList.add("open"); }
  function closeModal(id) { document.getElementById(id).classList.remove("open"); }

  document.querySelectorAll("[data-close]").forEach(btn => btn.addEventListener("click", () => closeModal(btn.dataset.close)));
  document.querySelectorAll(".modal-backdrop").forEach(bd => bd.addEventListener("click", e => { if (e.target === bd) bd.classList.remove("open"); }));

  // Data bank tabs
  document.querySelectorAll(".db-tab").forEach(tab => {
    tab.addEventListener("click", () => {
      sfx.tap();
      document.querySelectorAll(".db-tab").forEach(t => t.classList.remove("active"));
      document.querySelectorAll(".db-pane").forEach(p => p.classList.remove("active"));
      tab.classList.add("active");
      document.getElementById(`dbpane-${tab.dataset.dbtab}`).classList.add("active");
      if (tab.dataset.dbtab === "browse") renderBrowseList();
    });
  });

  // Dynamic extra field in Add Question form
  document.getElementById("aq-skill").addEventListener("change", (e) => {
    const sk = e.target.value;
    const wrap = document.getElementById("aq-extra-wrap");
    const lbl = document.getElementById("aq-extra-label");
    if (sk === "listening") { wrap.style.display = "block"; lbl.textContent = "Lời thoại tiếng Anh cần đọc (audioScript)"; }
    else if (sk === "reading") { wrap.style.display = "block"; lbl.textContent = "Đoạn truyện ngắn tiếng Anh (storyText)"; }
    else if (sk === "dialogue") { wrap.style.display = "block"; lbl.textContent = "Tên người hỏi (mặc định: Alex)"; }
    else wrap.style.display = "none";
  });

  document.getElementById("form-add-q").addEventListener("submit", (e) => {
    e.preventDefault();
    const skill = document.getElementById("aq-skill").value;
    const answer = Number(document.getElementById("aq-answer").value);
    const prompt = document.getElementById("aq-prompt").value.trim();
    const extra = document.getElementById("aq-extra").value.trim();
    const options = [0, 1, 2, 3].map(i => document.getElementById(`aq-opt${i}`).value.trim());
    const trans = document.getElementById("aq-trans").value.trim();
    const why = document.getElementById("aq-why").value.trim();
    const tip = document.getElementById("aq-tip").value.trim() || "Đọc kỹ từ khóa trong câu hỏi.";
    const vocab = document.getElementById("aq-vocab").value
      .split(";").map(s => s.trim()).filter(Boolean)
      .map(s => { const [en, vi] = s.split("="); return [en.trim(), (vi || "").trim()]; });
    const wrongLines = document.getElementById("aq-wrongs").value.split("\n").map(s => s.trim()).filter(Boolean);
    const wrongReasons = {};
    let wi = 0;
    for (let i = 0; i < 4; i++) {
      if (i !== answer) { wrongReasons[i] = wrongLines[wi++] || "Không phù hợp với ngữ cảnh hoặc ngữ pháp."; }
    }
    const id = `c_${skill[0]}${Date.now().toString(36).slice(-5)}`;
    const draft = { id, skill, part: ISLAND_MAP[skill].part, type: "mcq", prompt, options, answer, trans, why, wrongReasons, tip, clue: "Chú ý từ khóa chính trong câu hỏi.", vocab };
    if (skill === "grammar") draft.sentence = prompt;
    if (skill === "listening") draft.audioScript = extra || prompt;
    if (skill === "reading") { draft.storyTitle = "📖 Câu chuyện mới"; draft.storyText = extra || prompt; }
    if (skill === "dialogue") { draft.speakerA = { name: extra || "Alex", ava: "👦", text: prompt }; draft.speakerB = { name: "Ben", ava: "👧" }; }

    const res = validateQuestion(draft, 0);
    if (!res.ok) { showToast(`❌ ${res.error}`); return; }
    customQuestions.push(res.q);
    saveCustom();
    rebuildQuestions();
    addSyncLog(`✍️ Đã thêm thủ công câu #${id} (${ISLAND_MAP[skill].name}).`);
    e.target.reset();
    document.getElementById("aq-extra-wrap").style.display = "none";
    renderDataBankModal();
    renderHome();
    showToast(`✅ Đã thêm câu mới #${id} vào ${ISLAND_MAP[skill].name}!`);
  });

  // Manual file import (JSON / CSV)
  document.getElementById("input-import-file").addEventListener("change", async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const fb = document.getElementById("import-feedback");
    try {
      const text = await file.text();
      const mode = document.querySelector('input[name="import-mode"]:checked')?.value || "merge";
      const parsed = parseBankPayload(text, file.name);
      const { valid, errors } = validateQuestionList(parsed.questions);
      if (valid.length === 0) throw new Error("Không có câu hợp lệ nào trong file.");

      if (mode === "replace") {
        baseQuestions = valid;
      } else {
        const map = new Map(baseQuestions.map(q => [q.id, q]));
        for (const q of valid) map.set(q.id, q);
        baseQuestions = [...map.values()];
      }
      saveBank();
      rebuildQuestions();
      syncCfg.version = parsed.version || syncCfg.version;
      syncCfg.updatedAt = new Date().toISOString();
      saveSyncCfg();
      addSyncLog(`📥 Nhập file "${file.name}" (${mode === "replace" ? "thay thế" : "gộp"}): ${valid.length} câu hợp lệ${errors.length ? `, ${errors.length} lỗi bỏ qua` : ""}.`);
      fb.style.color = "var(--green-dark)";
      fb.textContent = `✅ Đã nạp ${valid.length} câu từ "${file.name}"${errors.length ? ` (bỏ qua ${errors.length} dòng lỗi: ${errors[0]})` : ""}!`;
      renderDataBankModal();
      renderHome();
      showToast(`✅ Đã nhập ${valid.length} câu hỏi!`);
    } catch (err) {
      fb.style.color = "var(--coral-dark)";
      fb.textContent = `❌ Lỗi đọc file: ${err.message}`;
    } finally {
      e.target.value = "";
    }
  });

  document.getElementById("btn-export-json").addEventListener("click", () => {
    const cleanList = QUESTIONS.map(({ _isCustom, ...rest }) => rest);
    const out = {
      version: bumpMinorVersion(syncCfg.version),
      updatedAt: new Date().toISOString(),
      title: "Flyers Quest — Ngân hàng câu hỏi Cambridge A2 Flyers",
      questions: cleanList
    };
    downloadFile("questions.json", JSON.stringify(out, null, 2), "application/json;charset=utf-8");
    showToast(`💾 Đã xuất questions.json (${cleanList.length} câu)!`);
  });

  function bumpMinorVersion(v) {
    const m = String(v || "1.0.0").match(/^(\d+)\.(\d+)\.(\d+)$/);
    if (!m) return "1.1.0";
    return `${m[1]}.${Number(m[2]) + 1}.0`;
  }

  document.getElementById("btn-export-csv-template").addEventListener("click", () => {
    const header = "id,skill,part,type,prompt,optA,optB,optC,optD,answer,trans,why,wrongA,wrongB,wrongC,wrongD,tip,clue,vocab,audioScript,storyTitle,storyText,speakerA,speakerAText,speakerB,tokens,extraTokens";
    const sample1 = 'v_new01,vocab,R&W Part 1,mcq,"This person helps sick animals at a clinic.",a vet,a chef,a pilot,a driver,A,"Người này chữa cho động vật bị ốm ở phòng khám.","Từ khóa sick animals chỉ bác sĩ thú y (vet).","","a chef là đầu bếp","a pilot là phi công","a driver là tài xế","Thấy animals + doctor → vet!","Đọc cụm sick animals.","vet=bác sĩ thú y;clinic=phòng khám",,,,,,,,';
    const sample2 = 'g_new01,grammar,R&W Part 4,mcq,"She has already ___ her homework.",do,did,done,doing,C,"Cô ấy đã làm xong bài tập về nhà rồi.","Sau has already dùng phân từ 3 (V3): done.","do là nguyên mẫu","did là quá khứ đơn","","doing là V-ing","Công thức: have/has + already + V3!","Nhìn chữ has already trước chỗ trống.","already=đã rồi;homework=bài tập",,,,,,,,';
    downloadFile("flyers_template.csv", "\uFEFF" + header + "\n" + sample1 + "\n" + sample2 + "\n", "text/csv;charset=utf-8");
    showToast("📄 Đã tải file mẫu flyers_template.csv!");
  });

  let restoreArmed = false;
  document.getElementById("btn-restore-factory").addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    if (!restoreArmed) {
      restoreArmed = true;
      btn.textContent = "⚠️ Chạm lần nữa để khôi phục 220 câu gốc";
      setTimeout(() => { restoreArmed = false; btn.textContent = "↩️ Khôi phục 220 câu gốc"; }, 4000);
      return;
    }
    restoreArmed = false;
    btn.textContent = "↩️ Khôi phục 220 câu gốc";
    syncCfg.remoteUrl = "";
    syncCfg.lastHash = "";
    syncCfg.version = "0.0.0";
    customQuestions = [];
    saveCustom();
    saveSyncCfg();
    await syncFromSource(true);
    renderDataBankModal();
  });

  document.getElementById("btn-sync-now").addEventListener("click", async () => {
    const btn = document.getElementById("btn-sync-now");
    btn.disabled = true;
    btn.textContent = "🔄 Đang kiểm tra...";
    await syncFromSource(true);
    btn.disabled = false;
    btn.textContent = "🔄 Kiểm tra & Cập nhật ngay";
    renderDataBankModal();
  });

  document.getElementById("btn-toggle-autosync").addEventListener("click", () => {
    syncCfg.autoSync = !syncCfg.autoSync;
    saveSyncCfg();
    scheduleAutoSync();
    renderDataBankModal();
    showToast(syncCfg.autoSync ? "🔄 Đã BẬT tự động cập nhật" : "⏸️ Đã TẮT tự động cập nhật");
  });

  document.getElementById("select-sync-interval").addEventListener("change", (e) => {
    syncCfg.intervalMinutes = Number(e.target.value);
    saveSyncCfg();
    scheduleAutoSync();
    showToast(syncCfg.intervalMinutes > 0 ? `Sẽ tự kiểm tra mỗi ${syncCfg.intervalMinutes} phút` : "Chỉ tự kiểm tra khi mở app");
  });

  document.getElementById("btn-save-remote-url").addEventListener("click", async () => {
    const url = document.getElementById("input-remote-url").value.trim();
    if (url && !/^https?:\/\//i.test(url)) {
      showToast("URL cần bắt đầu bằng https:// hoặc http://");
      return;
    }
    syncCfg.remoteUrl = url;
    syncCfg.lastHash = "";
    saveSyncCfg();
    const res = await syncFromSource(true);
    if (res.ok) renderDataBankModal();
  });

  document.getElementById("btn-use-default-source").addEventListener("click", async () => {
    syncCfg.remoteUrl = "";
    syncCfg.lastHash = "";
    saveSyncCfg();
    await syncFromSource(true);
    renderDataBankModal();
  });

  document.getElementById("db-search").addEventListener("input", renderBrowseList);
  document.getElementById("db-filter-skill").addEventListener("change", renderBrowseList);

  // Profile / Stickers / Mistakes / Parent modals
  function renderProfileModal() {
    document.getElementById("input-player-name").value = state.name;
    const pick = document.getElementById("avatar-picker");
    pick.innerHTML = "";
    AVATARS.forEach(em => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `ava-opt ${state.avatar === em ? "selected" : ""}`;
      b.textContent = em;
      b.addEventListener("click", () => { sfx.tap(); state.avatar = em; renderProfileModal(); });
      pick.appendChild(b);
    });
  }
  function renderStickersModal() {
    document.getElementById("stickers-summary").textContent =
      `Bé đã mở khóa ${state.unlockedStickers.length} / ${STICKERS.length} huy hiệu. Chơi đều mỗi ngày để sưu tầm đủ nhé!`;
    document.getElementById("stickers-grid").innerHTML = STICKERS.map(sk => {
      const has = state.unlockedStickers.includes(sk.id);
      return `<div class="sticker-tile ${has ? "" : "locked"}"><span class="em">${sk.emoji}</span><div class="nm">${escapeHtml(sk.name)}</div><div class="cond">${has ? "✓ Đã mở khóa" : escapeHtml(sk.cond)}</div></div>`;
    }).join("");
  }
  function renderMistakesModal() {
    const ids = mistakeIds();
    const body = document.getElementById("mistakes-body");
    if (ids.length === 0) {
      body.innerHTML = `<div style="text-align:center;padding:24px 12px;font-weight:800;color:var(--green-dark);font-size:17px;">🌟 Tuyệt vời! Sổ tay đang trống vì bé chưa có câu nào sai!</div>`;
      return;
    }
    const rows = ids.map(id => {
      const q = QUESTIONS.find(x => x.id === id);
      if (!q) return "";
      const isl = ISLAND_MAP[q.skill] || ISLANDS[0];
      const promptTxt = q.type === "builder" ? q.viPrompt : q.skill === "dialogue" ? q.speakerA.text : q.skill === "grammar" ? q.sentence : q.prompt;
      const ansTxt = q.type === "builder" ? q.answerText : q.options[q.answer];
      return `
        <div class="mistake-item">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
            <span class="pill pill-part">${isl.emoji} ${isl.name}</span>
            <span style="font-size:12px;font-weight:800;color:var(--coral-dark);">Sai ${state.mistakes[id].count} lần · Đúng liên tiếp ${state.mistakes[id].streakRight}/2</span>
          </div>
          <div class="mistake-q">${escapeHtml(promptTxt)}</div>
          <div class="mistake-ans">✅ Đáp án đúng: ${escapeHtml(ansTxt)}</div>
          <div class="mistake-exp">${q.why}</div>
        </div>`;
    }).join("");
    body.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
        <span style="font-size:14px;font-weight:700;color:var(--ink-soft);">Trả lời đúng <strong>2 lần liên tiếp</strong> câu sẽ tự tốt nghiệp!</span>
        <button class="btn btn-coral btn-sm" id="btn-modal-review-go" type="button">🚀 Ôn ngay (${ids.length} câu)</button>
      </div>${rows}`;
    document.getElementById("btn-modal-review-go").addEventListener("click", () => { closeModal("modal-mistakes"); startRound("review"); });
  }
  function renderParentModal() {
    let totalQ = 0, totalR = 0;
    const bars = ALL_SKILLS.map(isl => {
      const st = state.skillStats[isl.id] || { right: 0, total: 0, bestStars: 0 };
      totalQ += st.total; totalR += st.right;
      const pct = st.total > 0 ? Math.round((st.right / st.total) * 100) : 0;
      return `
        <div class="skill-bar-row">
          <div class="skill-bar-top">
            <span>${isl.emoji} ${isl.name} (${isl.part})</span>
            <span style="color:${st.total === 0 ? "var(--muted)" : pct >= 75 ? "var(--green-dark)" : pct >= 50 ? "var(--sun-dark)" : "var(--coral-dark)"}">
              ${st.total === 0 ? "Chưa luyện" : `${st.right}/${st.total} đúng (${pct}%)`}
            </span>
          </div>
          <div class="skill-track"><div class="skill-fill" style="width:${pct}%;background:${isl.color};"></div></div>
        </div>`;
    }).join("");
    const overallPct = totalQ > 0 ? Math.round((totalR / totalQ) * 100) : 0;
    document.getElementById("parent-body").innerHTML = `
      <div class="result-metrics" style="margin-top:0;">
        <div class="metric-box"><div class="metric-val">${totalQ}</div><div class="metric-lbl">Tổng lượt làm câu</div></div>
        <div class="metric-box"><div class="metric-val">${overallPct}%</div><div class="metric-lbl">Độ chính xác chung</div></div>
        <div class="metric-box"><div class="metric-val">${state.bestStreak}</div><div class="metric-lbl">Chuỗi đúng dài nhất</div></div>
      </div>
      <h4 style="margin:6px 0 12px;font-size:16px;font-weight:900;">Tiến độ theo từng phần thi Cambridge A2 Flyers</h4>
      ${bars}
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-top:16px;">
        <button class="btn btn-blue btn-sm" id="btn-parent-databank" type="button">🗄️ Mở Ngân hàng đề</button>
        <button class="btn btn-white btn-sm" id="btn-reset-progress" type="button" style="color:var(--coral-dark);border-color:#F7C2C2;">🗑️ Xóa tiến độ chơi lại</button>
      </div>`;
    document.getElementById("btn-parent-databank").addEventListener("click", () => {
      closeModal("modal-parent"); renderDataBankModal(); openModal("modal-databank");
    });
    const resetBtn = document.getElementById("btn-reset-progress");
    let armed = false;
    resetBtn.addEventListener("click", () => {
      if (!armed) {
        armed = true;
        resetBtn.textContent = "⚠️ Chạm lần nữa để xác nhận xóa";
        resetBtn.style.background = "var(--coral-soft)";
        setTimeout(() => { armed = false; resetBtn.textContent = "🗑️ Xóa tiến độ chơi lại"; resetBtn.style.background = ""; }, 4000);
        return;
      }
      state = defaultState(); saveState(); closeModal("modal-parent"); renderHome(); showToast("Đã đặt lại tiến độ về ban đầu!");
    });
  }

  // Primary buttons
  document.getElementById("btn-open-databank").addEventListener("click", () => { renderDataBankModal(); openModal("modal-databank"); });
  document.getElementById("btn-hero-databank").addEventListener("click", () => { renderDataBankModal(); openModal("modal-databank"); });
  document.getElementById("btn-open-profile").addEventListener("click", () => { renderProfileModal(); openModal("modal-profile"); });
  document.getElementById("btn-save-profile").addEventListener("click", () => {
    state.name = document.getElementById("input-player-name").value.trim() || "Sâu";
    saveState(); closeModal("modal-profile"); renderHome(); showToast(`Chào mừng nhà thám hiểm ${state.name}!`);
  });
  document.getElementById("btn-open-stickers").addEventListener("click", () => { renderStickersModal(); openModal("modal-stickers"); });
  document.getElementById("btn-all-stickers").addEventListener("click", () => { renderStickersModal(); openModal("modal-stickers"); });
  document.getElementById("btn-open-mistakes").addEventListener("click", () => { renderMistakesModal(); openModal("modal-mistakes"); });
  document.getElementById("btn-open-parent").addEventListener("click", () => { renderParentModal(); openModal("modal-parent"); });
  document.getElementById("btn-open-ipad").addEventListener("click", () => openModal("modal-ipad"));
  document.getElementById("btn-toggle-sound").addEventListener("click", () => {
    state.soundOn = !state.soundOn;
    if (!state.soundOn) stopSpeech();
    saveState(); renderTopBar();
    showToast(state.soundOn ? "🔊 Đã bật âm thanh & giọng đọc" : "🔇 Đã tắt âm thanh");
  });
  document.getElementById("btn-start-boss").addEventListener("click", () => { sfx.tap(); startRound("boss"); });
  document.getElementById("btn-start-review").addEventListener("click", () => { sfx.tap(); startRound("review"); });
  document.getElementById("btn-back-home").addEventListener("click", () => { sfx.tap(); showScreen("screen-home"); renderHome(); });
  document.getElementById("btn-res-replay").addEventListener("click", () => { sfx.tap(); startRound(session.mode); });
  document.getElementById("btn-res-review").addEventListener("click", () => { sfx.tap(); startRound("review"); });
  document.getElementById("btn-res-home").addEventListener("click", () => { sfx.tap(); showScreen("screen-home"); renderHome(); });

  document.getElementById("btn-hint").addEventListener("click", () => {
    if (session.answered) return;
    const q = session.queue[session.index];
    sfx.tap();
    session.hintUsed = true;
    document.getElementById("hint-text").textContent = q.clue;
    document.getElementById("hint-banner").style.display = "flex";
    document.getElementById("btn-hint").disabled = true;
    if (q.type === "mcq" && session.eliminatedIndices.length === 0) {
      const wrongIdxs = q.options.map((_, i) => i).filter(i => i !== q.answer);
      const pick = wrongIdxs[Math.floor(Math.random() * wrongIdxs.length)];
      session.eliminatedIndices.push(pick);
      const el = document.querySelector(`.opt-btn[data-idx="${pick}"]`);
      if (el) el.classList.add("eliminated");
    }
  });
  document.getElementById("btn-speak-q").addEventListener("click", () => {
    const q = session.queue[session.index];
    const txt = q.type === "builder" ? q.answerText
      : q.skill === "dialogue" ? q.speakerA.text
      : q.skill === "grammar" ? q.sentence.replace("___", "blank")
      : q.skill === "reading" ? `${q.storyText} Question: ${q.prompt}`
      : q.prompt;
    speakText(txt, state.speechRate);
  });

  document.querySelectorAll(".round-len-btn").forEach(btn => {
    btn.addEventListener("click", () => { sfx.tap(); state.roundLen = Number(btn.dataset.len); saveState(); renderHome(); });
  });
  document.querySelectorAll(".speed-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      sfx.tap(); state.speechRate = Number(btn.dataset.speed); saveState(); renderHome();
      speakText("Hello explorer! Welcome to Flyers Quest!", state.speechRate);
    });
  });

  // Connectivity & Auto-Sync hooks
  window.addEventListener("online", () => { updateSyncBadge(); if (syncCfg.autoSync) syncFromSource(false); });
  window.addEventListener("offline", updateSyncBadge);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && syncCfg.autoSync && navigator.onLine) syncFromSource(false);
  });

  // Register Service Worker for offline PWA support on iPadOS 26.6
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }


  /* =====================================================================
     8. TIMED MOCK EXAM ENGINE (GRADE 5 GLOBAL SUCCESS & GRADE 6 CLC)
     ===================================================================== */
  let exam = {
    skill: "grade5",
    title: "",
    questions: [],
    displayOrders: [],
    answers: {},
    flags: {},
    currentIdx: 0,
    totalSeconds: 1200,
    remainingSeconds: 1200,
    paused: false,
    timerId: null,
    finished: false,
    reviewFilter: "all",
    lastSummary: null,
    exitArmed: false,
    submitArmed: false
  };

  function stopExamTimer() {
    if (exam.timerId) { clearInterval(exam.timerId); exam.timerId = null; }
  }

  function formatMMSS(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = String(Math.floor(s / 60)).padStart(2, "0");
    const r = String(s % 60).padStart(2, "0");
    return `${m}:${r}`;
  }

  function updateExamTimerUI() {
    const pill = document.getElementById("exam-timer");
    if (!pill) return;
    pill.textContent = (exam.paused ? "⏸️ " : "⏱️ ") + formatMMSS(exam.remainingSeconds);
    pill.className = "timer-pill" + (exam.remainingSeconds <= 120 ? " danger" : exam.remainingSeconds <= 300 ? " warn" : "");
  }

  function startExamTimer() {
    stopExamTimer();
    exam.timerId = setInterval(() => {
      if (exam.paused || exam.finished) return;
      exam.remainingSeconds = Math.max(0, exam.remainingSeconds - 1);
      updateExamTimerUI();
      if (exam.remainingSeconds === 0) {
        showToast("⏰ Hết giờ! Hệ thống tự động nộp bài và chấm điểm.");
        finishExam();
      }
    }, 1000);
  }

  function startExam(skill, count, minutes) {
    const pool = QUESTIONS.filter(q => q.skill === skill && q.type === "mcq");
    if (pool.length === 0) {
      showToast("Chưa có câu hỏi cho đề thi này — hãy cập nhật Ngân hàng đề!");
      return;
    }
    const picked = shuffle(pool).slice(0, Math.min(count, pool.length));
    const title = skill === "grade5"
      ? `📘 Đề thi thử Lớp 5 (${picked.length} câu)`
      : `🎓 Đề thi thử Lớp 6 CLC (${picked.length} câu)`;

    exam = {
      skill,
      title,
      questions: picked,
      displayOrders: picked.map(() => shuffle([0, 1, 2, 3])),
      answers: {},
      flags: {},
      currentIdx: 0,
      totalSeconds: minutes * 60,
      remainingSeconds: minutes * 60,
      paused: false,
      timerId: null,
      finished: false,
      reviewFilter: "all",
      lastSummary: { skill, count, minutes },
      exitArmed: false,
      submitArmed: false
    };

    document.getElementById("exam-title").textContent = title;
    document.getElementById("btn-exam-pause").textContent = "⏸️";
    document.getElementById("btn-exam-exit").textContent = "← Thoát thi";
    document.getElementById("btn-exam-submit").textContent = "📨 Nộp bài";
    showScreen("screen-exam");
    updateExamTimerUI();
    renderExamQuestion();
    startExamTimer();
  }

  function renderExamNav() {
    const nav = document.getElementById("exam-nav-grid");
    const answeredCount = Object.keys(exam.answers).length;
    document.getElementById("exam-answered-count").textContent = `${answeredCount}/${exam.questions.length}`;
    nav.innerHTML = "";
    exam.questions.forEach((_, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      const cls = ["exam-qnum"];
      if (exam.answers[idx] !== undefined) cls.push("answered");
      if (idx === exam.currentIdx) cls.push("current");
      if (exam.flags[idx]) cls.push("flagged");
      b.className = cls.join(" ");
      b.textContent = String(idx + 1);
      b.addEventListener("click", () => {
        sfx.tap();
        exam.currentIdx = idx;
        renderExamQuestion();
      });
      nav.appendChild(b);
    });
  }

  function renderExamQuestion() {
    const q = exam.questions[exam.currentIdx];
    const order = exam.displayOrders[exam.currentIdx];
    const letters = ["A", "B", "C", "D"];
    const total = exam.questions.length;

    document.getElementById("exam-q-num-pill").textContent = `Câu ${exam.currentIdx + 1} / ${total}`;
    document.getElementById("exam-q-part-pill").textContent = q.part || ISLAND_MAP[q.skill].name;
    document.getElementById("exam-q-text").textContent = q.prompt || q.sentence || "";

    const flagBtn = document.getElementById("btn-exam-flag");
    flagBtn.textContent = exam.flags[exam.currentIdx] ? "🚩 Bỏ đánh dấu" : "🚩 Đánh dấu";
    flagBtn.className = `btn btn-sm ${exam.flags[exam.currentIdx] ? "btn-sun" : "btn-white"}`;

    const grid = document.getElementById("exam-options-grid");
    grid.innerHTML = "";
    order.forEach((origIdx, displayIdx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      const isSel = exam.answers[exam.currentIdx] === origIdx;
      btn.className = `opt-btn${isSel ? " exam-selected" : ""}`;
      btn.innerHTML = `<span class="opt-key">${letters[displayIdx]}</span><span class="opt-text">${escapeHtml(q.options[origIdx])}</span>`;
      btn.addEventListener("click", () => {
        sfx.tap();
        exam.answers[exam.currentIdx] = origIdx;
        renderExamQuestion();
      });
      grid.appendChild(btn);
    });

    const prevBtn = document.getElementById("btn-exam-prev");
    const nextBtn = document.getElementById("btn-exam-next");
    prevBtn.disabled = exam.currentIdx === 0;
    nextBtn.disabled = exam.currentIdx === total - 1;
    document.getElementById("exam-foot-status").textContent =
      exam.answers[exam.currentIdx] !== undefined ? "✓ Đã chọn đáp án" : "Chưa chọn đáp án";
    renderExamNav();
  }

  function finishExam() {
    if (exam.finished) return;
    exam.finished = true;
    stopExamTimer();

    const total = exam.questions.length;
    const elapsed = exam.totalSeconds - exam.remainingSeconds;
    let right = 0;

    if (!state.skillStats[exam.skill]) state.skillStats[exam.skill] = { right: 0, total: 0, bestStars: 0 };
    const st = state.skillStats[exam.skill];

    exam.questions.forEach((q, idx) => {
      st.total += 1;
      const chosen = exam.answers[idx];
      if (chosen === q.answer) {
        right += 1;
        st.right += 1;
        if (state.mistakes[q.id]) {
          state.mistakes[q.id].streakRight = (state.mistakes[q.id].streakRight || 0) + 1;
          if (state.mistakes[q.id].streakRight >= 2) delete state.mistakes[q.id];
        }
      } else {
        state.mistakes[q.id] = {
          count: ((state.mistakes[q.id] && state.mistakes[q.id].count) || 0) + 1,
          streakRight: 0
        };
      }
    });

    const score10 = ((right / total) * 10).toFixed(1);
    const starsEarned = Number(score10) >= 9 ? 5 : Number(score10) >= 7 ? 3 : Number(score10) >= 5 ? 1 : 0;
    const xpEarned = right * 10 + (Number(score10) >= 8 ? 30 : 10);
    state.stars += starsEarned;
    state.xp += xpEarned;
    state.totalRounds += 1;
    const pct = Math.round((right / total) * 100);
    if (starsEarned >= 5 && st.bestStars < 3) st.bestStars = 3;
    else if (starsEarned >= 3 && st.bestStars < 2) st.bestStars = 2;
    else if (starsEarned >= 1 && st.bestStars < 1) st.bestStars = 1;

    checkStickers(pct);
    saveState();
    renderTopBar();

    showScreen("screen-exam-result");
    sfx.win();
    if (Number(score10) >= 8) launchConfetti(90);

    document.getElementById("exres-trophy").textContent = Number(score10) >= 9 ? "🏆" : Number(score10) >= 7 ? "🥇" : Number(score10) >= 5 ? "🎖️" : "💪";
    document.getElementById("exres-title").textContent = `Kết quả: ${exam.title}`;
    document.getElementById("exres-subtitle").textContent = `Đã lưu các câu sai vào Sổ tay câu sai để Sâu ôn lại dễ dàng!`;
    document.getElementById("exres-score10").textContent = `${score10} / 10`;
    document.getElementById("exres-grade").textContent =
      Number(score10) >= 9 ? "🌟 Xuất sắc!"
      : Number(score10) >= 8 ? "🎉 Giỏi!"
      : Number(score10) >= 6.5 ? "👍 Khá tốt!"
      : Number(score10) >= 5 ? "📚 Đạt — cố thêm nhé!"
      : "💪 Cần ôn kỹ phần giải thích bên dưới!";
    document.getElementById("exres-right").textContent = `${right}/${total}`;
    document.getElementById("exres-wrong").textContent = String(total - right);
    document.getElementById("exres-time").textContent = formatMMSS(elapsed);
    document.getElementById("exres-xp").textContent = `+${xpEarned}`;

    exam.reviewFilter = "all";
    renderExamReviewList();
  }

  function renderExamReviewList() {
    const listEl = document.getElementById("exres-review-list");
    const letters = ["A", "B", "C", "D"];
    document.querySelectorAll(".exres-filter-btn").forEach(b => {
      b.className = `btn btn-sm exres-filter-btn ${b.dataset.filter === exam.reviewFilter ? "btn-blue" : "btn-white"}`;
    });

    const html = exam.questions.map((q, idx) => {
      const chosen = exam.answers[idx];
      const isRight = chosen === q.answer;
      if (exam.reviewFilter === "wrong" && isRight) return "";
      const order = exam.displayOrders[idx];
      const chosenDisplay = chosen !== undefined ? order.indexOf(chosen) : -1;
      const ansDisplay = order.indexOf(q.answer);
      const wrongItems = order.map((origIdx, dispIdx) => {
        if (origIdx === q.answer) return "";
        const reason = (q.wrongReasons && q.wrongReasons[origIdx]) || "";
        return reason ? `<div class="distractor-item">❌ <b>${letters[dispIdx]}. ${escapeHtml(q.options[origIdx])}</b>: ${reason}</div>` : "";
      }).join("");
      const vocabChips = (q.vocab || []).map(([en, vi]) =>
        `<button class="vocab-chip" type="button" data-word="${escapeHtml(en)}">🔊 <span>${escapeHtml(en)}</span> <span class="vi">(${escapeHtml(vi)})</span></button>`
      ).join("");

      return `
        <div class="review-item-card ${isRight ? "is-right" : "is-wrong"}">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px;">
            <span class="pill ${isRight ? "pill-skill" : "pill-review"}">${isRight ? "✅ Đúng" : chosen === undefined ? "⚪ Bỏ qua" : "❌ Sai"} · Câu ${idx + 1}</span>
            <span class="pill pill-part">${escapeHtml(q.part || "")}</span>
          </div>
          <div style="font-size:17px;font-weight:900;color:#16243A;line-height:1.4;margin-bottom:6px;">${escapeHtml(q.prompt || q.sentence || "")}</div>
          <div style="font-size:14px;font-weight:700;color:var(--ink-soft);margin-bottom:8px;">
            Bạn chọn: <strong>${chosenDisplay >= 0 ? letters[chosenDisplay] + ". " + escapeHtml(q.options[chosen]) : "(chưa chọn)"}</strong>
            &nbsp;·&nbsp; Đáp án đúng: <strong style="color:var(--green-dark);">${letters[ansDisplay]}. ${escapeHtml(q.options[q.answer])}</strong>
          </div>
          <div class="exp-block exp-trans" style="margin-bottom:8px;padding:10px 12px;">
            <div class="exp-block-label">🇻🇳 Dịch nghĩa</div>
            <div>${escapeHtml(q.trans)}</div>
          </div>
          <div class="exp-block exp-why" style="margin-bottom:8px;padding:10px 12px;">
            <div class="exp-block-label">✅ Vì sao đáp án đúng?</div>
            <div>${q.why}</div>
          </div>
          <div class="exp-block exp-wrong-list" style="margin-bottom:8px;padding:10px 12px;">
            <div class="exp-block-label">🔍 Soi từng đáp án sai</div>
            <div class="distractor-grid">${wrongItems}</div>
          </div>
          <div class="exp-block exp-tip" style="margin-bottom:8px;padding:10px 12px;">
            <div class="exp-block-label">💡 Mẹo nhớ</div>
            <div>${q.tip}</div>
          </div>
          ${vocabChips ? `<div class="vocab-chips">${vocabChips}</div>` : ""}
        </div>`;
    }).join("");

    listEl.innerHTML = html || `<div style="padding:22px;font-weight:800;color:var(--green-dark);">🌟 Xuất sắc! Bé không làm sai câu nào cả!</div>`;
    listEl.querySelectorAll(".vocab-chip").forEach(chip => chip.addEventListener("click", () => speakText(chip.dataset.word, 0.88)));
  }

  document.getElementById("btn-exam-g5-20").addEventListener("click", () => { sfx.tap(); startExam("grade5", 20, 20); });
  document.getElementById("btn-exam-g5-10").addEventListener("click", () => { sfx.tap(); startExam("grade5", 10, 10); });
  document.getElementById("btn-practice-g5").addEventListener("click", () => { sfx.tap(); startRound("grade5"); });
  document.getElementById("btn-exam-clc-20").addEventListener("click", () => { sfx.tap(); startExam("grade6_clc", 20, 25); });
  document.getElementById("btn-exam-clc-10").addEventListener("click", () => { sfx.tap(); startExam("grade6_clc", 10, 12); });
  document.getElementById("btn-practice-clc").addEventListener("click", () => { sfx.tap(); startRound("grade6_clc"); });

  document.getElementById("btn-exam-prev").addEventListener("click", () => {
    if (exam.currentIdx > 0) { sfx.tap(); exam.currentIdx -= 1; renderExamQuestion(); }
  });
  document.getElementById("btn-exam-next").addEventListener("click", () => {
    if (exam.currentIdx < exam.questions.length - 1) { sfx.tap(); exam.currentIdx += 1; renderExamQuestion(); }
  });
  document.getElementById("btn-exam-flag").addEventListener("click", () => {
    sfx.tap();
    exam.flags[exam.currentIdx] = !exam.flags[exam.currentIdx];
    renderExamQuestion();
  });
  document.getElementById("btn-exam-speak").addEventListener("click", () => {
    const q = exam.questions[exam.currentIdx];
    speakText(q.speakText || q.prompt || q.sentence || "", state.speechRate);
  });
  document.getElementById("btn-exam-pause").addEventListener("click", (e) => {
    exam.paused = !exam.paused;
    e.currentTarget.textContent = exam.paused ? "▶️" : "⏸️";
    updateExamTimerUI();
    showToast(exam.paused ? "⏸️ Đã tạm dừng đồng hồ" : "▶️ Tiếp tục làm bài!");
  });
  document.getElementById("btn-exam-exit").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    if (!exam.exitArmed) {
      exam.exitArmed = true;
      btn.textContent = "⚠️ Chạm nữa để thoát";
      setTimeout(() => { exam.exitArmed = false; btn.textContent = "← Thoát thi"; }, 3500);
      return;
    }
    exam.exitArmed = false;
    stopExamTimer();
    showScreen("screen-home");
    renderHome();
  });
  document.getElementById("btn-exam-submit").addEventListener("click", (e) => {
    const btn = e.currentTarget;
    const unanswered = exam.questions.length - Object.keys(exam.answers).length;
    if (unanswered > 0 && !exam.submitArmed) {
      exam.submitArmed = true;
      btn.textContent = `⚠️ Còn ${unanswered} câu — chạm nữa để nộp`;
      setTimeout(() => { exam.submitArmed = false; btn.textContent = "📨 Nộp bài"; }, 4000);
      return;
    }
    exam.submitArmed = false;
    finishExam();
  });
  document.getElementById("btn-exres-retry").addEventListener("click", () => {
    sfx.tap();
    const s = exam.lastSummary || { skill: "grade5", count: 20, minutes: 20 };
    startExam(s.skill, s.count, s.minutes);
  });
  document.getElementById("btn-exres-home").addEventListener("click", () => {
    sfx.tap(); showScreen("screen-home"); renderHome();
  });
  document.querySelectorAll(".exres-filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      sfx.tap(); exam.reviewFilter = btn.dataset.filter; renderExamReviewList();
    });
  });

  // Initial boot: render cached immediately, then auto-sync from server / remote feed
  renderHome();
  if (QUESTIONS.length === 0 || syncCfg.autoSync) {
    syncFromSource(false);
  }
  scheduleAutoSync();
})();

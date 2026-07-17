// ============ Lưu trữ & khởi tạo dữ liệu ============
const STORAGE_KEY = "evoc_cards_v1";
const REVIEW_LOG_KEY = "evoc_review_log_v1";

function todayISO() {
  return new Date().toISOString().slice(0, 10); // "YYYY-MM-DD"
}

function loadCards() {
  const raw = localStorage.getItem(STORAGE_KEY);
  let cards = raw ? JSON.parse(raw) : [];

  const seedById = new Map(SEED_VOCAB.map(s => [s.id, s]));
  const existingIds = new Set(cards.map(c => c.id));

  // Nếu data.js được cập nhật sau này (thêm ipa, ví dụ, cụm từ...), đồng bộ lại
  // nội dung cho các thẻ seed đã có trong localStorage — nhưng KHÔNG đụng vào
  // tiến trình ôn tập (ef/interval/repetitions/dueDate) đã lưu của người dùng.
  cards.forEach(c => {
    if (c.source === "seed" && seedById.has(c.id)) {
      const seed = seedById.get(c.id);
      c.term = seed.term;
      c.ipa = seed.ipa;
      c.meaning = seed.meaning;
      c.examples = seed.examples;
      c.collocations = seed.collocations;
      c.nuance = seed.nuance;
      c.usage = seed.usage;
    }
  });

  // Thêm các từ mới trong SEED_VOCAB mà localStorage chưa có
  SEED_VOCAB.forEach(seed => {
    if (!existingIds.has(seed.id)) {
      cards.push(makeNewCard({ ...seed, source: "seed" }));
    }
  });

  saveCards(cards);
  return cards;
}

function saveCards(cards) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
}

function makeNewCard(fields) {
  return {
    id: fields.id,
    term: fields.term,
    ipa: fields.ipa || "",
    meaning: fields.meaning,
    examples: fields.examples || [], // [{ en, vi }]
    collocations: fields.collocations || [], // [{ phrase, ipa, meaning }]
    nuance: fields.nuance || "",
    usage: fields.usage || "",
    source: fields.source || "user",
    ef: 2.5,
    interval: 0,
    repetitions: 0,
    dueDate: todayISO() // từ mới thì đến hạn ôn ngay hôm nay
  };
}

let cards = loadCards();

// ============ Nhật ký ôn tập theo ngày ============
function loadReviewLog() {
  const raw = localStorage.getItem(REVIEW_LOG_KEY);
  return raw ? JSON.parse(raw) : {};
}

function saveReviewLog(log) {
  localStorage.setItem(REVIEW_LOG_KEY, JSON.stringify(log));
}

let reviewLog = loadReviewLog(); // { "YYYY-MM-DD": [cardId, ...] }

function logReview(cardId) {
  const today = todayISO();
  if (!reviewLog[today]) reviewLog[today] = [];
  if (!reviewLog[today].includes(cardId)) reviewLog[today].push(cardId);
  saveReviewLog(reviewLog);
}

function formatDateVN(iso) {
  const [y, m, d] = iso.split("-");
  return `${d}/${m}/${y}`;
}

// ============ Thuật toán SM-2 đơn giản ============
// quality: 2 = Quên, 3 = Khó, 4 = Tốt, 5 = Dễ
function scheduleCard(card, quality) {
  if (quality < 3) {
    card.repetitions = 0;
    card.interval = 0; // ôn lại trong phiên hôm nay / ngày mai
  } else {
    if (card.repetitions === 0) {
      card.interval = 1;
    } else if (card.repetitions === 1) {
      card.interval = 6;
    } else {
      card.interval = Math.round(card.interval * card.ef);
    }
    card.repetitions += 1;
  }

  const qDiff = 5 - quality;
  card.ef = card.ef + (0.1 - qDiff * (0.08 + qDiff * 0.02));
  if (card.ef < 1.3) card.ef = 1.3;

  const due = new Date();
  due.setDate(due.getDate() + Math.max(card.interval, quality < 3 ? 0 : 1));
  card.dueDate = due.toISOString().slice(0, 10);

  return card;
}

// Tính trước số ngày sẽ dùng cho mỗi lựa chọn (để hiển thị preview trên nút)
function previewInterval(card, quality) {
  const clone = JSON.parse(JSON.stringify(card));
  scheduleCard(clone, quality);
  const days = Math.round((new Date(clone.dueDate) - new Date(todayISO())) / 86400000);
  if (days <= 0) return "hôm nay";
  if (days === 1) return "1 ngày";
  return days + " ngày";
}

// ============ Phát âm (Web Speech API) ============
const TTS_SUPPORTED = "speechSynthesis" in window;
let ttsVoices = [];

function loadVoices() {
  ttsVoices = window.speechSynthesis.getVoices();
}
if (TTS_SUPPORTED) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

function speak(text) {
  if (!TTS_SUPPORTED || !text) return;
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.9;
  const usVoice = ttsVoices.find(v => v.lang === "en-US") || ttsVoices.find(v => v.lang.startsWith("en"));
  if (usVoice) utterance.voice = usVoice;
  window.speechSynthesis.speak(utterance);
}

if (!TTS_SUPPORTED) document.body.classList.add("tts-unsupported");

// ============ Tab điều hướng (3 tab chính) ============
function activateTab(tabName) {
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
  const btn = document.querySelector(`.tab-btn[data-tab="${tabName}"]`);
  if (btn) btn.classList.add("active");
  document.getElementById("tab-" + tabName).classList.add("active");
}

document.querySelectorAll(".tab-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    activateTab(btn.dataset.tab);
    if (btn.dataset.tab === "browse") renderWordTable();
    if (btn.dataset.tab === "review") {
      updateStats();
      updateNavButtons();
      if (!currentCard) goToNextDue();
    }
  });
});

// ============ Ôn tập (Review) ============
const flashcardEl = document.getElementById("flashcard");
const flashcardInner = document.getElementById("flashcard-inner");
const cardTermEl = document.getElementById("card-term");
const cardIpaEl = document.getElementById("card-ipa");
const collocationsSection = document.getElementById("collocations-section");
const collocationListEl = document.getElementById("collocation-list");
const examplesSection = document.getElementById("examples-section");
const exampleListEl = document.getElementById("example-list");
const cardMeaningEl = document.getElementById("card-meaning");
const collocationMeaningSection = document.getElementById("collocation-meaning-section");
const collocationMeaningListEl = document.getElementById("collocation-meaning-list");
const exampleMeaningSection = document.getElementById("example-meaning-section");
const exampleMeaningListEl = document.getElementById("example-meaning-list");
const nuanceSection = document.getElementById("nuance-section");
const cardNuanceEl = document.getElementById("card-nuance");
const usageSection = document.getElementById("usage-section");
const cardUsageEl = document.getElementById("card-usage");
const ratingButtons = document.getElementById("rating-buttons");
const emptyState = document.getElementById("empty-state");
const prevCardBtn = document.getElementById("prev-card-btn");
const nextCardBtn = document.getElementById("next-card-btn");

let currentCard = null;
let isFlipped = false;

// Lịch sử điều hướng trong phiên ôn tập hiện tại (để Quay lại / Tiến tới)
let sessionHistory = []; // mảng id thẻ theo thứ tự đã xem
let historyPos = -1;

function getDueCards() {
  const today = todayISO();
  return cards.filter(c => c.dueDate <= today);
}

function updateStats() {
  document.getElementById("stat-due").textContent = getDueCards().length;
  document.getElementById("stat-total").textContent = cards.length;
  document.getElementById("stat-learned").textContent = cards.filter(c => c.repetitions > 0).length;
}

function updateNavButtons() {
  prevCardBtn.disabled = historyPos <= 0;
  nextCardBtn.disabled = historyPos >= sessionHistory.length - 1;
}

function speakerButton(text) {
  return TTS_SUPPORTED
    ? `<button type="button" class="speak-btn small" data-speak="${escapeHtml(text)}" title="Nghe phát âm">🔊</button>`
    : "";
}

// Hiển thị một thẻ cụ thể theo id (dùng cho cả luồng ôn tập bình thường,
// điều hướng Quay lại/Tiến tới, và khi bấm vào từ từ trang "Các ngày")
function renderCardById(id) {
  const card = cards.find(c => c.id === id);
  if (!card) {
    // Thẻ đã bị xóa: bỏ khỏi lịch sử và thử vị trí liền trước
    const idx = sessionHistory.indexOf(id);
    if (idx !== -1) sessionHistory.splice(idx, 1);
    historyPos = Math.min(historyPos, sessionHistory.length - 1);
    if (historyPos >= 0) {
      renderCardById(sessionHistory[historyPos]);
    } else {
      currentCard = null;
      goToNextDue();
    }
    return;
  }

  currentCard = card;
  isFlipped = false;
  flashcardInner.classList.remove("flipped");
  ratingButtons.classList.add("hidden");
  emptyState.classList.add("hidden");
  flashcardEl.classList.remove("hidden");

  // ---- Mặt trước (tiếng Anh) ----
  cardTermEl.textContent = card.term;
  cardIpaEl.textContent = card.ipa || "";
  cardIpaEl.classList.toggle("hidden", !card.ipa);

  const collocations = card.collocations || [];
  collocationsSection.classList.toggle("hidden", collocations.length === 0);
  collocationListEl.innerHTML = collocations.map(c => `
    <li>
      <span class="collocation-phrase">${escapeHtml(c.phrase)}</span>
      ${c.ipa ? `<span class="collocation-ipa">${escapeHtml(c.ipa)}</span>` : ""}
      ${speakerButton(c.phrase)}
    </li>
  `).join("");

  const examples = card.examples || [];
  examplesSection.classList.toggle("hidden", examples.length === 0);
  exampleListEl.innerHTML = examples.map(ex => `
    <li>
      <span class="example-text">${escapeHtml(ex.en)}</span>
      ${speakerButton(ex.en)}
    </li>
  `).join("");

  // ---- Mặt sau (tiếng Việt) ----
  cardMeaningEl.textContent = card.meaning;

  const collocationMeanings = collocations.filter(c => c.meaning);
  collocationMeaningSection.classList.toggle("hidden", collocationMeanings.length === 0);
  collocationMeaningListEl.innerHTML = collocationMeanings.map(c => `<li>${escapeHtml(c.meaning)}</li>`).join("");

  const exampleMeanings = examples.filter(ex => ex.vi);
  exampleMeaningSection.classList.toggle("hidden", exampleMeanings.length === 0);
  exampleMeaningListEl.innerHTML = exampleMeanings.map(ex => `<li>${escapeHtml(ex.vi)}</li>`).join("");

  nuanceSection.classList.toggle("hidden", !card.nuance);
  cardNuanceEl.textContent = card.nuance || "";
  usageSection.classList.toggle("hidden", !card.usage);
  cardUsageEl.textContent = card.usage || "";

  updateNavButtons();
}

// Lấy thẻ đến hạn tiếp theo, thêm vào lịch sử điều hướng
function goToNextDue() {
  const due = getDueCards();
  if (due.length === 0) {
    currentCard = null;
    flashcardEl.classList.add("hidden");
    ratingButtons.classList.add("hidden");
    emptyState.classList.remove("hidden");
    updateNavButtons();
    return;
  }
  const next = due[0];
  // Nếu đang xem lại lịch sử (không ở đầu), việc lấy thẻ mới sẽ "cắt" phần tiến tới cũ
  sessionHistory = sessionHistory.slice(0, historyPos + 1);
  sessionHistory.push(next.id);
  historyPos = sessionHistory.length - 1;
  renderCardById(next.id);
}

function goBack() {
  if (historyPos <= 0) return;
  historyPos--;
  renderCardById(sessionHistory[historyPos]);
}

function goForward() {
  if (historyPos >= sessionHistory.length - 1) return;
  historyPos++;
  renderCardById(sessionHistory[historyPos]);
}

prevCardBtn.addEventListener("click", goBack);
nextCardBtn.addEventListener("click", goForward);

function flipCard() {
  if (!currentCard) return;
  isFlipped = !isFlipped;
  flashcardInner.classList.toggle("flipped", isFlipped);
  if (isFlipped) {
    document.getElementById("preview-hard").textContent = previewInterval(currentCard, 3);
    document.getElementById("preview-good").textContent = previewInterval(currentCard, 4);
    document.getElementById("preview-easy").textContent = previewInterval(currentCard, 5);
    ratingButtons.classList.remove("hidden");
  } else {
    ratingButtons.classList.add("hidden");
  }
}

flashcardEl.addEventListener("click", e => {
  // Không lật thẻ nếu người dùng bấm nút loa hoặc chọn văn bản để đọc
  if (e.target.closest(".speak-btn")) return;
  flipCard();
});

document.addEventListener("keydown", e => {
  const reviewTabActive = document.getElementById("tab-review").classList.contains("active");
  if (!reviewTabActive) return;
  if (e.code === "Space") {
    e.preventDefault();
    flipCard();
  }
});

// Nghe phát âm: ủy quyền sự kiện cho mọi nút loa trong khu vực ôn tập
document.getElementById("review-area").addEventListener("click", e => {
  const btn = e.target.closest(".speak-btn");
  if (!btn) return;
  e.stopPropagation();
  speak(btn.dataset.speak || currentCard.term);
});

ratingButtons.addEventListener("click", e => {
  const btn = e.target.closest(".rate-btn");
  if (!btn || !currentCard) return;
  const quality = parseInt(btn.dataset.quality, 10);
  scheduleCard(currentCard, quality);
  logReview(currentCard.id);
  saveCards(cards);
  updateStats();
  goToNextDue();
});

// ============ Thêm từ mới ============
const addForm = document.getElementById("add-form");
const addFeedback = document.getElementById("add-feedback");

function parseLines(text) {
  return text.split("\n").map(l => l.trim()).filter(Boolean);
}

function parseCollocations(text) {
  return parseLines(text).map(line => {
    const [phrase, ipa] = line.split("|").map(s => s.trim());
    return { phrase, ipa: ipa || "", meaning: "" };
  });
}

function parseExamples(text) {
  return parseLines(text).map(line => ({ en: line, vi: "" }));
}

addForm.addEventListener("submit", e => {
  e.preventDefault();
  const term = document.getElementById("input-term").value.trim();
  const ipa = document.getElementById("input-ipa").value.trim();
  const meaning = document.getElementById("input-meaning").value.trim();
  const examples = parseExamples(document.getElementById("input-examples").value);
  const collocations = parseCollocations(document.getElementById("input-collocations").value);
  const nuance = document.getElementById("input-nuance").value.trim();
  const usage = document.getElementById("input-usage").value.trim();

  if (!term || !meaning) return;

  const id = "user-" + term.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") + "-" + Date.now();
  cards.push(makeNewCard({ id, term, ipa, meaning, examples, collocations, nuance, usage, source: "user" }));
  saveCards(cards);
  updateStats();

  addForm.reset();
  addFeedback.textContent = `Đã thêm từ "${term}".`;
  addFeedback.classList.remove("hidden");
  setTimeout(() => addFeedback.classList.add("hidden"), 2500);
});

// ============ Danh sách từ (Browse) ============
const searchBox = document.getElementById("search-box");
const wordTableBody = document.getElementById("word-table-body");

function renderWordTable() {
  const query = searchBox.value.trim().toLowerCase();
  const filtered = cards.filter(c =>
    c.term.toLowerCase().includes(query) || c.meaning.toLowerCase().includes(query)
  );

  filtered.sort((a, b) => a.term.localeCompare(b.term));

  wordTableBody.innerHTML = filtered.map(c => `
    <tr>
      <td>${escapeHtml(c.term)}</td>
      <td>${escapeHtml(c.ipa || "")}</td>
      <td>${escapeHtml(c.meaning)}</td>
      <td>${c.dueDate}</td>
      <td>${c.source === "seed" ? "Mẫu" : "Tự thêm"}</td>
      <td><button class="delete-btn" data-id="${c.id}">Xóa</button></td>
    </tr>
  `).join("");
}

wordTableBody.addEventListener("click", e => {
  const btn = e.target.closest(".delete-btn");
  if (!btn) return;
  const id = btn.dataset.id;
  cards = cards.filter(c => c.id !== id);
  saveCards(cards);
  renderWordTable();
  updateStats();
});

searchBox.addEventListener("input", renderWordTable);

// ============ Trang "Các ngày" ============
const daysBtn = document.getElementById("days-btn");
const tabDays = document.getElementById("tab-days");
const daysListView = document.getElementById("days-list-view");
const dayDetailView = document.getElementById("day-detail-view");
const daysListEl = document.getElementById("days-list");
const dayDetailTitle = document.getElementById("day-detail-title");
const dayWordsListEl = document.getElementById("day-words-list");
const backToDaysBtn = document.getElementById("back-to-days-btn");

function renderDaysList() {
  const dates = Object.keys(reviewLog).sort((a, b) => b.localeCompare(a));
  daysListEl.innerHTML = dates.length === 0
    ? `<li class="hint">Chưa có lịch sử ôn tập nào. Hãy ôn vài từ ở tab "Ôn tập" trước đã.</li>`
    : dates.map(date => `
        <li>
          <button type="button" class="day-btn" data-date="${date}">
            <span class="day-date">${formatDateVN(date)}</span>
            <span class="day-count">${reviewLog[date].length} từ</span>
          </button>
        </li>
      `).join("");
}

function renderDayWords(date) {
  const ids = reviewLog[date] || [];
  const wordCards = ids.map(id => cards.find(c => c.id === id)).filter(Boolean);
  dayDetailTitle.textContent = `Từ đã ôn ngày ${formatDateVN(date)}`;
  dayWordsListEl.innerHTML = wordCards.length === 0
    ? `<li class="hint">Các từ của ngày này không còn tồn tại (đã bị xóa).</li>`
    : wordCards.map(c => `
        <li>
          <button type="button" class="word-jump-btn" data-id="${c.id}">
            <span class="word-jump-term">${escapeHtml(c.term)}</span>
            <span class="word-jump-meaning">${escapeHtml(c.meaning)}</span>
          </button>
        </li>
      `).join("");
}

daysBtn.addEventListener("click", () => {
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
  tabDays.classList.add("active");
  daysListView.classList.remove("hidden");
  dayDetailView.classList.add("hidden");
  renderDaysList();
});

daysListEl.addEventListener("click", e => {
  const btn = e.target.closest(".day-btn");
  if (!btn) return;
  renderDayWords(btn.dataset.date);
  daysListView.classList.add("hidden");
  dayDetailView.classList.remove("hidden");
});

backToDaysBtn.addEventListener("click", () => {
  dayDetailView.classList.add("hidden");
  daysListView.classList.remove("hidden");
});

dayWordsListEl.addEventListener("click", e => {
  const btn = e.target.closest(".word-jump-btn");
  if (!btn) return;
  jumpToCard(btn.dataset.id);
});

function jumpToCard(id) {
  const card = cards.find(c => c.id === id);
  if (!card) return;

  activateTab("review");

  sessionHistory = sessionHistory.slice(0, historyPos + 1);
  sessionHistory.push(id);
  historyPos = sessionHistory.length - 1;
  renderCardById(id);
  updateStats();
}

// ============ Khởi động ============
// Escape thủ công (bao gồm cả dấu nháy) vì chuỗi này còn được chèn vào
// thuộc tính HTML (data-speak="..."), nơi div.innerHTML không tự escape dấu ".
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

updateStats();
goToNextDue();

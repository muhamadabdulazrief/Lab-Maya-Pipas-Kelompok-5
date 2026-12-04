const itemDetails = {
  erlenmeyer: {
    emoji: "🧪",
    title: "Labu Erlenmeyer 250 mL",
    description: "Labu berbentuk kerucut dengan leher sempit yang membantu mengurangi percikan saat cairan diaduk.",
    use: "Gunakan hanya sesuai arahan guru dan prosedur keselamatan laboratorium."
  },
  beaker: {
    emoji: "🥛",
    title: "Gelas Beaker 500 mL",
    description: "Wadah laboratorium untuk menampung dan mencampur cairan. Skala volumenya hanya untuk perkiraan.",
    use: "Jangan gunakan gelas laboratorium untuk makanan atau minuman."
  },
  hotplate: {
    emoji: "♨️",
    title: "Hotplate + Magnetic Stirrer",
    description: "Alat untuk memanaskan dan mengaduk larutan secara terkendali.",
    use: "Pengoperasian wajib diawasi guru; jauhkan bahan mudah terbakar dari sumber panas."
  },
  termometer: {
    emoji: "🌡️",
    title: "Termometer (0–100°C)",
    description: "Alat untuk memantau suhu cairan selama kegiatan laboratorium.",
    use: "Hindari menyentuh bagian sensor atau meninggalkan termometer di wadah panas."
  },
  corong: {
    emoji: "⚗️",
    title: "Corong Pisah 500 mL",
    description: "Peralatan untuk membantu memisahkan dua lapisan cairan yang tidak saling bercampur.",
    use: "Pastikan keran tertutup sebelum digunakan dan ikuti arahan guru."
  },
  timbangan: {
    emoji: "⚖️",
    title: "Timbangan Digital",
    description: "Alat untuk mengukur massa bahan dengan ketelitian yang lebih baik.",
    use: "Letakkan di permukaan rata dan gunakan wadah timbang yang sesuai."
  },
  jelantah: {
    emoji: "🫙",
    title: "Minyak Jelantah",
    description: "Minyak bekas yang dapat dimanfaatkan sebagai contoh bahan baku dalam pembelajaran biodiesel.",
    use: "Saring dan tangani hanya dalam konteks demonstrasi yang diawasi."
  },
  metanol: {
    emoji: "☠️",
    title: "Metanol (CH₃OH)",
    description: "Bahan kimia beracun dan mudah terbakar yang dapat membahayakan kesehatan melalui paparan.",
    use: "Tidak untuk dicoba sendiri. Penanganan hanya oleh personel terlatih di fasilitas yang sesuai."
  },
  naoh: {
    emoji: "⚠️",
    title: "NaOH / KOH",
    description: "Basa kuat yang dapat menyebabkan luka bakar kimia pada kulit dan mata.",
    use: "Tidak untuk dicoba sendiri. Ikuti lembar data keselamatan dan arahan personel laboratorium."
  },
  akuades: {
    emoji: "💧",
    title: "Akuades (H₂O)",
    description: "Air yang telah dimurnikan dan digunakan dalam berbagai kegiatan laboratorium.",
    use: "Gunakan sesuai kebutuhan praktikum dan jangan kembalikan sisa ke botol asal."
  }
};

const quizQuestions = [
  {
    question: "Apa fungsi utama penyaringan minyak jelantah sebelum proses transesterifikasi?",
    options: [
      "Menghilangkan sisa partikel makanan agar reaksi berjalan bersih",
      "Menaikkan kadar metanol dalam minyak",
      "Mengubah minyak menjadi air"
    ],
    answer: 0,
    explanation: "Penyaringan menghilangkan partikel padat dari minyak sehingga reaksi transesterifikasi berjalan lebih optimal."
  },
  {
    question: "Bahan kimia mana yang digunakan sebagai katalis dalam pembuatan biodiesel?",
    options: [
      "Akuades (H₂O)",
      "NaOH atau KOH",
      "Gliserol"
    ],
    answer: 1,
    explanation: "NaOH atau KOH adalah katalis basa yang mempercepat reaksi transesterifikasi antara minyak dan metanol."
  },
  {
    question: "Mengapa metanol harus ditangani dengan sangat hati-hati di laboratorium?",
    options: [
      "Metanol tidak berbahaya jika terhirup",
      "Metanol bersifat beracun dan mudah terbakar",
      "Metanol selalu aman pada suhu berapa pun"
    ],
    answer: 1,
    explanation: "Metanol bersifat beracun dan mudah terbakar dengan titik nyala −11°C, sehingga wajib ditangani dengan APD lengkap."
  },
  {
    question: "Berapa suhu optimal reaksi transesterifikasi dalam pembuatan biodiesel?",
    options: [
      "30°C",
      "60°C",
      "100°C"
    ],
    answer: 1,
    explanation: "60°C adalah suhu optimal. Di atas 65°C metanol mulai menguap dan reaksi menghasilkan sabun berlebih."
  },
  {
    question: "Apa yang terbentuk di lapisan BAWAH setelah campuran reaksi didiamkan 24 jam?",
    options: [
      "Biodiesel berwarna kuning jernih",
      "Metanol murni",
      "Gliserol berwarna cokelat"
    ],
    answer: 2,
    explanation: "Gliserol lebih berat sehingga mengendap di lapisan bawah, sedangkan biodiesel berada di lapisan atas."
  },
  {
    question: "Reaksi transesterifikasi menghasilkan produk utama berupa…",
    options: [
      "Trigliserida + Air",
      "FAME (Fatty Acid Methyl Ester) + Gliserol",
      "Metanol + NaOH"
    ],
    answer: 1,
    explanation: "Trigliserida + 3 CH₃OH → 3 FAME (biodiesel) + Gliserol. FAME inilah yang disebut biodiesel."
  },
  {
    question: "Apa tindakan PERTAMA yang tepat jika NaOH mengenai kulit?",
    options: [
      "Mengusapnya dengan kain kering lalu melanjutkan kerja",
      "Membilas dengan air mengalir minimal 15 menit dan segera melapor",
      "Mengoleskan minyak agar tidak perih"
    ],
    answer: 1,
    explanation: "NaOH bersifat korosif. Bilas segera dengan air mengalir minimal 15 menit dan minta bantuan guru atau petugas lab."
  }
];

const numberFormat = new Intl.NumberFormat("id-ID", {
  maximumFractionDigits: 2
});

let currentQuestion = 0;
let quizScore = 0;
let quizAnswered = false;
let lastFocusedElement = null;
let pageSections = [];
let currentPageIndex = 0;
let currentProcessStep = 1;

function scrollToSection(selector) {
  const section = document.querySelector(selector);
  if (section) navigateToSection(section.id);
}

function navigateToSection(sectionId, updateHistory = true) {
  const nextIndex = pageSections.findIndex((section) => section.id === sectionId);
  if (nextIndex < 0) return false;

  currentPageIndex = nextIndex;
  pageSections.forEach((section, index) => {
    const isActive = index === currentPageIndex;
    section.hidden = !isActive;
    section.setAttribute("aria-hidden", String(!isActive));
    section.classList.toggle("page-active", isActive);
  });

  const activeSection = pageSections[currentPageIndex];
  const heading = activeSection.querySelector("h1, h2");
  if (heading) document.title = `Lab Maya — ${heading.innerText.trim().replace(/\s+/g, " ")}`;

  document.querySelectorAll(".nav-link").forEach((link) => {
    const isActive = link.dataset.section === sectionId;
    link.classList.toggle("active", isActive);
    if (isActive) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  updatePageNavigation();
  closeMenu();

  if (updateHistory && window.location.hash !== `#${sectionId}`) {
    window.history.pushState({ page: sectionId }, "", `#${sectionId}`);
  }
  if (updateHistory) {
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (!activeSection.hasAttribute("tabindex")) activeSection.setAttribute("tabindex", "-1");
    activeSection.focus({ preventScroll: true });
  }
  return true;
}

function updatePageNavigation() {
  const previous = document.getElementById("page-prev");
  const next = document.getElementById("page-next");
  const count = document.getElementById("page-count");
  const progress = document.getElementById("page-progress");
  const fill = document.getElementById("page-progress-fill");
  if (!previous || !next || !count || !progress || !fill) return;

  const pageNumber = currentPageIndex + 1;
  previous.disabled = currentPageIndex === 0;
  next.disabled = currentPageIndex === pageSections.length - 1;
  count.textContent = `Halaman ${pageNumber} dari ${pageSections.length}`;
  progress.setAttribute("aria-valuemax", String(pageSections.length));
  progress.setAttribute("aria-valuenow", String(pageNumber));
  fill.style.width = `${(pageNumber / pageSections.length) * 100}%`;
}

function updateAssistantContext(stepNumber) {
  const step = document.querySelector(`.step-item[data-step="${stepNumber}"] .step-info h4`);
  const context = document.getElementById("assistant-context");
  if (!step || !context) return;
  context.textContent = `Konteks saat ini: Tahap ${stepNumber} — ${step.textContent.trim()}`;
}

function getCurrentStepExplanation() {
  const detail = document.querySelector(".step-detail.active");
  if (!detail) return "Pilih salah satu tahap pada daftar proses terlebih dahulu.";

  const heading = detail.querySelector("h3");
  const paragraph = detail.querySelector(".step-desc > p");
  const tipElement = detail.querySelector(".step-tip");
  const title = heading ? heading.textContent.trim() : "";
  const description = paragraph ? paragraph.textContent.trim() : "";
  const parameters = Array.from(detail.querySelectorAll(".step-param .param"))
    .map((parameter) => {
      const label = parameter.querySelector("span");
      const value = parameter.querySelector("strong");
      return label && value ? `${label.textContent.trim()}: ${value.textContent.trim()}` : "";
    })
    .filter(Boolean)
    .join("; ");
  const tip = tipElement ? tipElement.textContent.trim() : "";

  return [title, description, parameters && `Ringkasnya: ${parameters}.`, tip]
    .filter(Boolean)
    .join(" ");
}

function getAssistantReply(question) {
  const normalized = question.toLowerCase().replace(/[?!.,:;()]/g, " ");
  const includesAny = (...keywords) => keywords.some((keyword) => normalized.includes(keyword));

  if (includesAny("terkena", "tumpah", "terhirup", "tertelan", "kulit", "mata", "kecelakaan", "darurat")) {
    return "Jika ini kejadian nyata, hentikan kegiatan dan segera beri tahu guru atau petugas laboratorium. Menjauh dari area bahaya, ikuti SOP serta lembar data keselamatan bahan, dan minta bantuan medis bila ada paparan. Jangan menangani tumpahan bahan kimia sendiri.";
  }
  if (includesAny("apd", "keselamatan", "k3", "aman", "sarung tangan", "kacamata", "jas lab")) {
    return "Utamakan instruksi guru dan SOP laboratorium. Kenakan APD yang diwajibkan dan sesuai lembar data keselamatan, jangan bekerja sendiri, serta jauhkan metanol dari sumber api. Masker biasa belum tentu melindungi dari uap kimia.";
  }
  if (includesAny("tahap ini", "langkah ini", "proses ini", "jelaskan tahap", "jelasin tahap", "tujuan tahap")) {
    return getCurrentStepExplanation();
  }
  if (includesAny("transesterifikasi", "fame", "reaksi")) {
    return "Transesterifikasi adalah reaksi yang mengubah trigliserida pada minyak dengan metanol menjadi FAME (biodiesel) dan gliserol. Katalis membantu reaksi; penjelasan dan angka di halaman ini hanya untuk belajar, bukan prosedur kerja.";
  }
  if (includesAny("metanol", "methanol")) {
    return "Metanol beracun dan mudah terbakar. Hindari paparan dan sumber api; penanganannya hanya boleh mengikuti SOP, lembar data keselamatan, fasilitas yang sesuai, dan pengawasan guru atau petugas terlatih.";
  }
  if (includesAny("naoh", "koh", "katalis")) {
    return "NaOH dan KOH adalah basa kuat yang dapat menyebabkan luka bakar kimia. Dalam materi ini keduanya dibahas sebagai katalis; jangan menimbang atau mencampurnya tanpa arahan guru dan prosedur keselamatan.";
  }
  if (includesAny("lapisan", "gliserol", "pisah", "pemisahan")) {
    return "Dalam model materi ini, campuran yang didiamkan membentuk lapisan biodiesel di bagian atas dan gliserol di bagian bawah. Hasil nyata dapat berbeda dan harus dinilai oleh pengajar.";
  }
  if (includesAny("suhu", "temperatur", "panas", "60")) {
    return "Simulator memakai 60°C sebagai titik acuan edukatif. Angka simulator bukan rekomendasi untuk memanaskan bahan kimia; jangan melakukan percobaan tanpa fasilitas dan pengawasan yang sesuai.";
  }
  if (includesAny("cuci", "pencucian", "kering", "pengeringan")) {
    return "Tahap ini menggambarkan pemisahan residu dan pengeringan secara konseptual. Penanganan cairan, pemanasan, dan limbah harus mengikuti SOP laboratorium serta instruksi guru.";
  }
  if (includesAny("alat", "erlenmeyer", "beaker", "corong", "termometer")) {
    return "Buka halaman Alat & Bahan dan pilih nama alat untuk melihat fungsinya. Gunakan perlengkapan hanya sesuai instruksi pengajar dan prosedur laboratorium.";
  }
  return "Saya bisa membantu menjelaskan tahap yang sedang dipilih, transesterifikasi, fungsi katalis, risiko metanol, pemisahan lapisan, atau keselamatan kerja. Coba tanyakan dengan topik yang lebih spesifik.";
}

function appendAssistantMessage(text, kind) {
  const messages = document.getElementById("assistant-messages");
  if (!messages) return;

  const message = document.createElement("div");
  message.className = `assistant-message ${kind === "user" ? "assistant-user" : "assistant-reply"}`;

  const speaker = document.createElement("span");
  speaker.className = "assistant-speaker";
  speaker.textContent = kind === "user" ? "Kamu" : "Asisten";

  const body = document.createElement("p");
  body.textContent = text;
  message.append(speaker, body);
  messages.append(message);
  messages.scrollTop = messages.scrollHeight;
}

function sendAssistantQuestion(event) {
  event.preventDefault();
  const input = document.getElementById("assistant-input");
  const question = input.value.trim();
  if (!question) return;

  appendAssistantMessage(question, "user");
  input.value = "";
  appendAssistantMessage(getAssistantReply(question), "assistant");
}

function toggleMenu() {
  const links = document.getElementById("nav-links");
  const toggle = document.querySelector(".nav-toggle");
  if (!links || !toggle) return;
  const isOpen = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
  toggle.setAttribute("aria-label", isOpen ? "Tutup navigasi" : "Buka navigasi");
  toggle.textContent = isOpen ? "✕" : "☰";
}

function closeMenu() {
  const links = document.getElementById("nav-links");
  const toggle = document.querySelector(".nav-toggle");
  if (!links || !toggle) return;
  links.classList.remove("open");
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-label", "Buka navigasi");
  toggle.textContent = "☰";
}

function showDetail(key) {
  const detail = itemDetails[key];
  const overlay = document.getElementById("modal-overlay");
  const content = document.getElementById("modal-content");
  if (!detail || !overlay || !content) return;

  lastFocusedElement = document.activeElement;
  content.innerHTML = "";

  const emoji = document.createElement("span");
  emoji.className = "modal-emoji";
  emoji.setAttribute("aria-hidden", "true");
  emoji.textContent = detail.emoji;

  const title = document.createElement("h2");
  title.className = "modal-title";
  title.id = "modal-title";
  title.textContent = detail.title;

  const description = document.createElement("p");
  description.className = "modal-desc";
  description.textContent = detail.description;

  const use = document.createElement("p");
  use.className = "modal-use";
  use.textContent = detail.use;

  content.append(emoji, title, description, use);
  overlay.classList.add("open");
  overlay.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  overlay.querySelector(".modal-close").focus();
}

function closeModal() {
  const overlay = document.getElementById("modal-overlay");
  if (!overlay || !overlay.classList.contains("open")) return;
  overlay.classList.remove("open");
  overlay.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
  if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
    lastFocusedElement.focus();
  }
}

function checkAPD() {
  const checks = Array.from(document.querySelectorAll(".apd-check"));
  const status = document.getElementById("apd-status");
  if (!status || checks.length === 0) return;

  const checkedCount = checks.filter((check) => check.checked).length;
  if (checkedCount === checks.length) {
    status.innerHTML = '<span class="apd-ok">✅ APD lengkap. Tetap ikuti arahan guru.</span>';
    return;
  }
  status.innerHTML = `<span class="apd-warning">⚠️ ${checkedCount} dari ${checks.length} APD dipilih. Lengkapi sebelum praktikum.</span>`;
}

function activateStep(stepNumber) {
  const steps = document.querySelectorAll(".step-item");
  const details = document.querySelectorAll(".step-detail");
  const requestedStep = Number(stepNumber);
  if (!Number.isInteger(requestedStep) || requestedStep < 1 || requestedStep > details.length) return;

  currentProcessStep = requestedStep;
  steps.forEach((step) => {
    const isActive = Number(step.dataset.step) === requestedStep;
    step.classList.toggle("active", isActive);
    step.setAttribute("aria-pressed", String(isActive));
  });
  details.forEach((detail, index) => {
    detail.classList.toggle("active", index + 1 === requestedStep);
  });
  updateAssistantContext(requestedStep);
}

function updateSimulator(rawTemperature) {
  const temperature = Number(rawTemperature);
  if (!Number.isFinite(temperature)) return;

  const boundedTemperature = Math.min(80, Math.max(30, temperature));
  const distanceFromOptimum = Math.abs(boundedTemperature - 60);
  const yieldPercent = Math.round(Math.max(25, 95 - distanceFromOptimum * 2));
  const soapPercent = Math.round(Math.min(60, 2 + Math.max(0, boundedTemperature - 60) * 2 + Math.max(0, 50 - boundedTemperature) * 0.3));
  const evaporationPercent = Math.round(Math.min(75, 3 + Math.max(0, boundedTemperature - 60) * 3));
  const optimal = boundedTemperature >= 55 && boundedTemperature <= 65;
  const outsideRange = boundedTemperature < 40 || boundedTemperature >= 70;

  document.getElementById("temp-display").textContent = String(boundedTemperature);
  document.getElementById("sim-title").textContent = optimal ? "Suhu Acuan" : boundedTemperature < 55 ? "Reaksi Lebih Lambat" : "Perlu Perhatian";
  document.getElementById("sim-desc").textContent = optimal
    ? "Dalam model edukatif ini, suhu berada di dekat titik acuan. Hasil simulasi bukan prediksi eksperimen nyata."
    : boundedTemperature < 55
      ? "Model menunjukkan reaksi berjalan lebih lambat pada suhu lebih rendah. Hasil aktual bergantung pada banyak faktor."
      : "Model menunjukkan risiko kehilangan metanol meningkat saat suhu lebih tinggi. Jangan melakukan eksperimen tanpa pengawasan.";

  const badge = document.getElementById("sim-badge");
  badge.className = `sim-badge ${optimal ? "" : outsideRange ? "danger" : "warn"}`.trim();
  badge.textContent = optimal ? "✅ Titik acuan" : outsideRange ? "⚠️ Di luar rentang acuan" : "ℹ️ Simulasi";

  setMeter("yield", yieldPercent);
  setMeter("sabun", soapPercent);
  setMeter("uap", evaporationPercent);

  const liquid = document.getElementById("sim-liquid");
  liquid.style.height = `${Math.max(28, yieldPercent)}%`;
  document.getElementById("sim-flask").style.borderColor = outsideRange ? "rgba(239,68,68,.75)" : optimal ? "rgba(34,197,94,.7)" : "rgba(255,255,255,.3)";
  document.getElementById("sim-flame").style.opacity = boundedTemperature > 65 ? "1" : "0.35";

  const alert = document.getElementById("danger-alert");
  alert.hidden = !outsideRange;
  document.getElementById("danger-title").textContent = boundedTemperature >= 70 ? "Model: suhu terlalu tinggi" : "Model: suhu jauh di bawah acuan";
  document.getElementById("danger-msg").textContent = boundedTemperature >= 70
    ? "Model edukatif memperkirakan penguapan metanol meningkat. Ini bukan panduan eksperimen; jangan memanaskan bahan kimia tanpa fasilitas dan pengawasan yang sesuai."
    : "Model edukatif memperkirakan reaksi berjalan lebih lambat. Hasil ini hanya ilustrasi, bukan hasil praktikum.";
}

function setMeter(name, value) {
  document.getElementById(`meter-${name}`).style.width = `${value}%`;
  document.getElementById(`meter-${name}-val`).textContent = `${value}%`;
}

function hitungBiodiesel() {
  const input = document.getElementById("calc-minyak");
  const error = document.getElementById("calc-error");
  const outputs = {
    oil: document.getElementById("res-minyak"),
    methanol: document.getElementById("res-metanol"),
    catalyst: document.getElementById("res-katalis"),
    biodiesel: document.getElementById("res-biodiesel"),
    glycerol: document.getElementById("res-gliserol"),
    carbonValue: document.getElementById("carbon-val"),
    carbonText: document.getElementById("carbon-text"),
    heroCarbon: document.getElementById("co2-hero")
  };
  const missingOutputs = Object.entries(outputs).filter(([, output]) => !output).map(([name]) => name);
  if (!input || !error || missingOutputs.length > 0) {
    const missing = missingOutputs.length > 0 ? missingOutputs.join(", ") : "input atau pesan validasi";
    throw new Error(`Elemen kalkulator tidak ditemukan: ${missing}.`);
  }
  const volume = Number(input.value);

  if (!input.value || !Number.isFinite(volume) || volume < 10 || volume > 5000) {
    const message = "Masukkan volume valid antara 10–5.000 mL.";
    input.setCustomValidity(message);
    input.setAttribute("aria-invalid", "true");
    error.textContent = message;
    [outputs.oil, outputs.methanol, outputs.catalyst, outputs.biodiesel, outputs.glycerol, outputs.carbonValue]
      .forEach((output) => {
        output.textContent = "—";
      });
    outputs.carbonText.textContent = "Masukkan volume yang valid untuk melihat estimasi edukatif.";
    outputs.heroCarbon.textContent = "0";
    return false;
  }

  input.setCustomValidity("");
  input.removeAttribute("aria-invalid");
  error.textContent = "";

  const methanolRatio = Number(document.getElementById("calc-rasio").value);
  const catalystFactor = document.getElementById("calc-katalis").value === "koh" ? 1.4 : 1;
  const methanol = volume * methanolRatio;
  const catalyst = volume * 0.01 * catalystFactor;
  const biodiesel = volume * 0.85;
  const glycerol = volume * 0.15;
  const carbon = volume * 0.0027;
  const catalystName = document.getElementById("calc-katalis").value === "koh" ? "KOH" : "NaOH";

  outputs.oil.textContent = `${numberFormat.format(volume)} mL`;
  outputs.methanol.textContent = `${numberFormat.format(methanol)} mL`;
  outputs.catalyst.textContent = `${numberFormat.format(catalyst)} g ${catalystName}`;
  outputs.biodiesel.textContent = `~${numberFormat.format(biodiesel)} mL`;
  outputs.glycerol.textContent = `~${numberFormat.format(glycerol)} mL`;
  outputs.carbonValue.textContent = `${numberFormat.format(carbon)} kg CO₂`;
  outputs.carbonText.innerHTML = `Dengan ${numberFormat.format(volume)} mL jelantah, perkiraan edukatifnya sekitar <strong>${numberFormat.format(carbon)} kg CO₂</strong>.`;
  outputs.heroCarbon.textContent = numberFormat.format(carbon);
  return true;
}

function renderQuestion() {
  const question = quizQuestions[currentQuestion];
  const options = document.getElementById("kuis-options");
  options.replaceChildren();
  quizAnswered = false;

  document.getElementById("kuis-card").hidden = false;
  document.getElementById("kuis-result").hidden = true;
  document.getElementById("kuis-num").textContent = String(currentQuestion + 1).padStart(2, "0");
  document.getElementById("kuis-question").textContent = question.question;
  document.getElementById("kuis-progress-text").textContent = `Soal ${currentQuestion + 1} / ${quizQuestions.length}`;
  document.getElementById("kuis-progress-fill").style.width = `${(currentQuestion / quizQuestions.length) * 100}%`;
  document.getElementById("kuis-feedback").hidden = true;
  document.getElementById("kuis-next").hidden = true;

  question.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option-btn";
    button.type = "button";
    button.innerHTML = `<span class="option-label">${String.fromCharCode(65 + index)}</span>`;
    const label = document.createElement("span");
    label.textContent = option;
    button.append(label);
    button.addEventListener("click", () => answerQuestion(index));
    options.append(button);
  });
}

function answerQuestion(selectedIndex) {
  if (quizAnswered) return;
  quizAnswered = true;

  const question = quizQuestions[currentQuestion];
  const correct = selectedIndex === question.answer;
  if (correct) quizScore += 1;

  document.querySelectorAll(".option-btn").forEach((button, index) => {
    button.disabled = true;
    if (index === question.answer) button.classList.add("correct");
    else if (index === selectedIndex) button.classList.add("wrong");
  });

  const feedback = document.getElementById("kuis-feedback");
  feedback.className = `kuis-feedback ${correct ? "correct" : "wrong"}`;
  feedback.textContent = `${correct ? "Benar! " : "Belum tepat. "}${question.explanation}`;
  feedback.hidden = false;

  const nextButton = document.getElementById("kuis-next");
  nextButton.textContent = currentQuestion === quizQuestions.length - 1 ? "Lihat Hasil →" : "Soal Berikutnya →";
  nextButton.hidden = false;
  document.getElementById("kuis-progress-fill").style.width = `${((currentQuestion + 1) / quizQuestions.length) * 100}%`;
}

function nextSoal() {
  if (!quizAnswered) return;
  if (currentQuestion < quizQuestions.length - 1) {
    currentQuestion += 1;
    renderQuestion();
    return;
  }

  document.getElementById("kuis-card").hidden = true;
  document.getElementById("kuis-result").hidden = false;
  document.getElementById("score-display").textContent = `${quizScore}/${quizQuestions.length}`;
  document.getElementById("result-emoji").textContent = quizScore === quizQuestions.length ? "🏆" : quizScore >= 3 ? "🌱" : "📚";
  document.getElementById("result-judul").textContent = quizScore === quizQuestions.length ? "Luar Biasa!" : quizScore >= 3 ? "Hasil yang Bagus!" : "Terus Belajar!";
  document.getElementById("result-pesan").textContent = `Kamu menjawab ${quizScore} dari ${quizQuestions.length} soal dengan benar.`;
  document.getElementById("co2-reward").textContent = "Poin kuis ini tidak mengukur dampak lingkungan nyata.";
}

function resetKuis() {
  currentQuestion = 0;
  quizScore = 0;
  quizAnswered = false;
  renderQuestion();
}

function initApp() {
  pageSections = Array.from(document.querySelectorAll("body > section[id]"));

  document.querySelectorAll(".ab-item").forEach((item) => {
    item.setAttribute("role", "button");
    item.setAttribute("tabindex", "0");
    item.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        item.click();
      }
    });
  });

  document.querySelectorAll(".step-item").forEach((step) => {
    step.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        activateStep(step.dataset.step);
      }
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    const targetId = link.getAttribute("href").slice(1);
    if (!pageSections.some((section) => section.id === targetId)) return;
    link.addEventListener("click", (event) => {
      event.preventDefault();
      navigateToSection(targetId);
    });
  });

  document.getElementById("page-prev").addEventListener("click", () => {
    if (currentPageIndex > 0) navigateToSection(pageSections[currentPageIndex - 1].id);
  });
  document.getElementById("page-next").addEventListener("click", () => {
    if (currentPageIndex < pageSections.length - 1) navigateToSection(pageSections[currentPageIndex + 1].id);
  });
  document.getElementById("assistant-form").addEventListener("submit", sendAssistantQuestion);
  document.querySelectorAll(".assistant-suggestion").forEach((button) => {
    button.addEventListener("click", () => {
      const input = document.getElementById("assistant-input");
      input.value = button.dataset.question;
      document.getElementById("assistant-form").requestSubmit();
    });
  });

  const syncPageWithHash = () => {
    const sectionId = window.location.hash.slice(1);
    if (!navigateToSection(sectionId, false)) navigateToSection(pageSections[0].id, false);
  };
  window.addEventListener("popstate", syncPageWithHash);
  window.addEventListener("hashchange", syncPageWithHash);

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
      closeMenu();
    }
    if (event.key === "Tab" && document.getElementById("modal-overlay").classList.contains("open")) {
      const focusable = document.querySelectorAll(".modal-box button, .modal-box a, .modal-box [tabindex]:not([tabindex='-1'])");
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  document.getElementById("page-pagination").hidden = false;
  syncPageWithHash();
  updateAssistantContext(currentProcessStep);
  renderQuestion();
  updateSimulator(document.getElementById("temp-slider").value);
  hitungBiodiesel();
}

initApp();
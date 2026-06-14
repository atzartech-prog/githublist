/**
 * HP Bekas Jadi Harta Karun - Web App Logic
 * Fun, non-serious catalog of mobile hacking repositories
 */

// CURATED REPOSITORIES DATABASE
const repos = [
  // CATEGORY: TERMUX
  {
    name: "termux-app",
    author: "termux",
    url: "https://github.com/termux/termux-app",
    category: "termux",
    desc: "Gerbang utama menuju terminal Linux di Android. Tanpa ini, HP jadul Anda hanyalah ganjal pintu yang mahal.",
    tinkerLevel: "💀 (Beginner Hacker)",
    coffeeRequired: "1 cangkir",
    risk: "Sangat Rendah",
    score: 10
  },
  {
    name: "tamp",
    author: "sekedus",
    url: "https://github.com/sekedus/tamp",
    category: "termux",
    desc: "Apache, MariaDB, PHP, dan phpMyAdmin langsung di Termux. Server mini hemat listrik siap tempur untuk hosting lokal.",
    tinkerLevel: "💀💀 (Solderer)",
    coffeeRequired: "3 cangkir",
    risk: "Rendah",
    score: 8
  },
  {
    name: "termux-desktop",
    author: "adi1090x",
    url: "https://github.com/adi1090x/termux-desktop",
    category: "termux",
    desc: "Mengubah terminal hitam-putih Termux Anda menjadi desktop retro-futuristik yang sangat indah. Awas lupa waktu buat ngulik tema!",
    tinkerLevel: "💀💀💀 (Rice Master)",
    coffeeRequired: "4 cangkir",
    risk: "Sedang",
    score: 9
  },
  {
    name: "Nethunter-In-Termux",
    author: "Hax4us",
    url: "https://github.com/Hax4us/Nethunter-In-Termux",
    category: "termux",
    desc: "Memasang sistem pentesting Kali NetHunter di Termux tanpa root. Cocok untuk bergaya ala peretas profesional saat nongkrong di cafe.",
    tinkerLevel: "💀💀💀💀 (L33t Wannabe)",
    coffeeRequired: "5 cangkir",
    risk: "Tinggi",
    score: 9
  },
  {
    name: "termux-webserver",
    author: "HadiKhoirudin",
    url: "https://github.com/HadiKhoirudin/termux-webserver",
    category: "termux",
    desc: "Skrip instalasi server Apache2 instan. Sekali klik, server menyala, dan Anda siap menyebarkan meme ke seluruh jaringan Wi-Fi rumah.",
    tinkerLevel: "💀 (Beginner Hacker)",
    coffeeRequired: "0.5 cangkir",
    risk: "Sangat Rendah",
    score: 7
  },
  {
    name: "termux-packages",
    author: "termux",
    url: "https://github.com/termux/termux-packages",
    category: "termux",
    desc: "Gudang resep kompilasi paket aplikasi untuk Termux. Untuk Anda yang ingin merakit aplikasi dari kode mentah secara manual.",
    tinkerLevel: "💀💀💀💀💀 (Wizard)",
    coffeeRequired: "1 teko",
    risk: "Sedang",
    score: 8
  },

  // CATEGORY: CYBERDECK
  {
    name: "Phone-i4-Cyberdeck",
    author: "n0xa",
    url: "https://github.com/n0xa/Phone-i4-Cyberdeck",
    category: "cyberdeck",
    desc: "Proyek merakit cyberdeck mini menggunakan HP Pixel 8 Pro dan keyboard mini Rii i4. Komputer cyberpunk saku yang sesungguhnya!",
    tinkerLevel: "💀💀💀 (Hardware Geek)",
    coffeeRequired: "3 cangkir + lakban",
    risk: "Sedang",
    score: 9
  },
  {
    name: "CyberDeck",
    author: "sarogamedev",
    url: "https://github.com/sarogamedev/CyberDeck",
    category: "cyberdeck",
    desc: "Mengubah Android menjadi stasiun pengetahuan luring (offline) berisi Wikipedia, peta, dan model AI lokal untuk skenario kiamat internet.",
    tinkerLevel: "💀💀 (Survivor)",
    coffeeRequired: "2 cangkir",
    risk: "Rendah",
    score: 10
  },
  {
    name: "awesome-handhelds",
    author: "SchweGELBin",
    url: "https://github.com/SchweGELBin/awesome-handhelds",
    category: "cyberdeck",
    desc: "Daftar kurasi konsol genggam kustom dan proyek cyberdeck mini paling keren di jagat raya. Sumber inspirasi DIY tanpa batas.",
    tinkerLevel: "💀 (Inspirasional)",
    coffeeRequired: "1 cangkir",
    risk: "Nihil",
    score: 8
  },
  {
    name: "cyberdeck-info",
    author: "jasonpiazza",
    url: "https://github.com/jasonpiazza/cyberdeck-info",
    category: "cyberdeck",
    desc: "Katalog referensi cyberdeck ekstrem dunia nyata. Penuh dengan Pelican case, keyboard mekanikal custom, dan baterai LiPo besar.",
    tinkerLevel: "💀💀 (Hardware Designer)",
    coffeeRequired: "2 cangkir",
    risk: "Solder Burn",
    score: 9
  },

  // CATEGORY: LINUX / POSTMARKETOS
  {
    name: "pmbootstrap",
    author: "postmarketOS",
    url: "https://gitlab.postmarketos.org/postmarketOS/pmbootstrap",
    category: "linux",
    desc: "Sistem build untuk memasang Alpine Linux (postmarketOS) pada HP Android jadul. Langkah pertama menjadi dewa daur ulang teknologi.",
    tinkerLevel: "💀💀💀💀💀 (Necromancer)",
    coffeeRequired: "2 teko",
    risk: "Hard Brick HP",
    score: 10
  },
  {
    name: "ubuntu-touch",
    author: "ubports",
    url: "https://github.com/ubports/ubuntu-touch",
    category: "linux",
    desc: "Sistem operasi Ubuntu asli dengan antarmuka sentuh untuk perangkat mobile. Bersihkan HP Anda dari pelacak Google selamanya.",
    tinkerLevel: "💀💀💀 (Linux Enthusiast)",
    coffeeRequired: "3 cangkir",
    risk: "Bootloop",
    score: 8
  },
  {
    name: "mobian",
    author: "mobian-archive",
    url: "https://github.com/mobian-archive/mobian",
    category: "linux",
    desc: "Proyek Debian Linux yang dioptimalkan untuk perangkat seluler. Jalankan perintah 'apt install' langsung di layar sentuh HP Anda.",
    tinkerLevel: "💀💀💀 (Debian Fanboy)",
    coffeeRequired: "3 cangkir",
    risk: "Bootloop",
    score: 8
  },
  {
    name: "pmaports",
    author: "postmarketOS",
    url: "https://gitlab.postmarketos.org/postmarketOS/pmaports",
    category: "linux",
    desc: "Koleksi resep paket dan driver perangkat keras untuk menjalankan Linux kernel utama di berbagai modul HP jadul.",
    tinkerLevel: "💀💀💀💀💀 (Kernel Builder)",
    coffeeRequired: "3 teko",
    risk: "Sangat Tinggi",
    score: 9
  },
  {
    name: "sailfishos",
    author: "Jolla",
    url: "https://github.com/sailfishos",
    category: "linux",
    desc: "Repositori komponen Sailfish OS, penerus sistem operasi legendaris MeeGo buatan Finlandia dengan navigasi gestur yang halus.",
    tinkerLevel: "💀💀💀 (Gesture Addict)",
    coffeeRequired: "2 cangkir",
    risk: "Sedang",
    score: 7
  },

  // CATEGORY: SAMSUNG DEX
  {
    name: "samsung-dex-standalone",
    author: "supermarsx",
    url: "https://github.com/supermarsx/magisk-samsung-dex-standalone-mode",
    category: "dex",
    desc: "Modul Magisk root untuk memaksa Samsung DeX berjalan langsung di layar HP/Tablet tanpa perlu colok monitor luar. Revolusioner!",
    tinkerLevel: "💀💀💀💀 (Root Wizard)",
    coffeeRequired: "4 cangkir",
    risk: "Soft Brick",
    score: 9
  },
  {
    name: "scrcpy",
    author: "Genymobile",
    url: "https://github.com/Genymobile/scrcpy",
    category: "dex",
    desc: "Menampilkan dan mengendalikan layar HP Android di komputer dengan latensi super rendah. Alat wajib para pengulik HP bekas.",
    tinkerLevel: "💀 (Sangat Mudah)",
    coffeeRequired: "0.5 cangkir",
    risk: "Sangat Rendah",
    score: 10
  },
  {
    name: "dextop",
    author: "n0xa",
    url: "https://github.com/n0xa/dextop",
    category: "dex",
    desc: "Kumpulan trik dan utilitas untuk mengubah tampilan Samsung DeX agar lebih mirip lingkungan kerja desktop Linux profesional.",
    tinkerLevel: "💀💀 (Tinkerer)",
    coffeeRequired: "2 cangkir",
    risk: "Rendah",
    score: 8
  }
];

// STATE MANAGEMENT
let activeFilter = "all";
let searchQuery = "";
let destructInterval = null;
let destructTime = 5;

// INITIALIZE APP
document.addEventListener("DOMContentLoaded", () => {
  renderCards();
  initListeners();
  
  // Show boot toast
  showSystemToast("SYS_BOOT: Berhasil memuat " + repos.length + " ramuan hacking!");
  
  // Animate statistics counters
  animateStats();
});

// ANIMATE STATS COUNTERS
function animateStats() {
  const countEl = document.getElementById("resurrect-count");
  let count = 0;
  const target = 1337;
  const interval = setInterval(() => {
    count += Math.floor(Math.random() * 50) + 10;
    if (count >= target) {
      countEl.textContent = target;
      clearInterval(interval);
    } else {
      countEl.textContent = count;
    }
  }, 30);
}

// RENDER REPOSITORY CARDS
function renderCards() {
  const grid = document.getElementById("vault-grid");
  grid.innerHTML = "";

  const filtered = repos.filter(repo => {
    const matchesCategory = activeFilter === "all" || repo.category === activeFilter;
    const matchesSearch = repo.name.toLowerCase().includes(searchQuery) ||
                          repo.author.toLowerCase().includes(searchQuery) ||
                          repo.desc.toLowerCase().includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="card-box" style="grid-column: 1 / -1; border-color: var(--neon-pink); text-align: center; padding: 3rem;">
        <span class="card-category" style="border-color: var(--neon-pink); color: var(--neon-pink);">ERROR 404</span>
        <h3 class="card-title text-red"><i class="fas fa-skull-crossbones"></i> KUBURAN KOSONG</h3>
        <p class="card-desc">Tidak ada repositori yang cocok dengan ramuan pencarian Anda. Mungkin sudah hangus terbakar solder.</p>
      </div>
    `;
    return;
  }

  filtered.forEach(repo => {
    const card = document.createElement("div");
    card.className = "card-box";
    card.innerHTML = `
      <span class="card-category">${repo.category}</span>
      <h3 class="card-title text-cyan">${repo.author}/${repo.name}</h3>
      <p class="card-desc">${repo.desc}</p>
      <div class="card-metrics">
        <div class="metric-row">
          <span class="metric-label">TINKER DIFFICULTY</span>
          <span class="metric-value rating-skulls">${repo.tinkerLevel}</span>
        </div>
        <div class="metric-row">
          <span class="metric-label">COFFEE REQUIRED</span>
          <span class="metric-value text-yellow">${repo.coffeeRequired}</span>
        </div>
        <div class="metric-row">
          <span class="metric-label">BRICK RISK LEVEL</span>
          <span class="metric-value ${repo.risk.toLowerCase().includes('tinggi') || repo.risk.toLowerCase().includes('burn') ? 'text-red' : 'text-cyan'}">${repo.risk}</span>
        </div>
        <div class="metric-row">
          <span class="metric-label">MEME RATING</span>
          <span class="metric-value text-yellow">${"★".repeat(repo.score / 2)}${"☆".repeat(5 - repo.score / 2)}</span>
        </div>
      </div>
      <a href="${repo.url}" target="_blank" class="card-btn">
        <i class="fab fa-github"></i> REPO_LINK.EXE
      </a>
    `;
    grid.appendChild(card);
  });
}

// SETUP EVENT LISTENERS
function initListeners() {
  // 1. Search input event
  document.getElementById("search-input").addEventListener("input", (e) => {
    searchQuery = e.target.value.toLowerCase();
    renderCards();
  });

  // 2. Tab button filters
  const tabs = document.querySelectorAll("#filter-tabs .tab-btn");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      activeFilter = tab.getAttribute("data-filter");
      renderCards();
      
      showSystemToast("FILTER_SET: " + activeFilter.toUpperCase());
    });
  });

  // 3. CRT Display effect toggler
  const crtBtn = document.getElementById("btn-toggle-crt");
  crtBtn.addEventListener("click", () => {
    const body = document.body;
    body.classList.toggle("crt-screen");
    const isCrt = body.classList.contains("crt-screen");
    crtBtn.innerHTML = `<i class="fas fa-tv"></i> EFEK CRT: ${isCrt ? 'ON' : 'OFF'}`;
    showSystemToast(isCrt ? "DISPLAY: CRT Mode diaktifkan!" : "DISPLAY: Flat LCD Mode diaktifkan!");
  });

  // 4. Self Destruct button
  const destructBtn = document.getElementById("btn-self-destruct");
  const modal = document.getElementById("destruct-modal");
  
  destructBtn.addEventListener("click", () => {
    startSelfDestruct();
  });

  // Abort self destruct on clicking modal
  modal.addEventListener("click", abortSelfDestruct);

  // 5. Easter egg skulls button
  document.querySelector(".easter-egg-btn").addEventListener("click", (e) => {
    e.preventDefault();
    triggerEasterEgg();
  });
}

// SELF DESTRUCT SEQUENCE
function startSelfDestruct() {
  const modal = document.getElementById("destruct-modal");
  const countdownEl = document.getElementById("countdown-timer");
  
  destructTime = 5;
  countdownEl.textContent = destructTime;
  modal.classList.remove("hidden");
  
  showSystemToast("ALERT: Penghancuran diri dimulai!", "danger");

  clearInterval(destructInterval);
  destructInterval = setInterval(() => {
    destructTime--;
    countdownEl.textContent = destructTime;
    
    // Play virtual shake on body
    document.body.style.animation = "shake 0.1s infinite";
    
    if (destructTime <= 0) {
      clearInterval(destructInterval);
      triggerGlitchExplosion();
    }
  }, 1000);
}

function abortSelfDestruct() {
  const modal = document.getElementById("destruct-modal");
  clearInterval(destructInterval);
  modal.classList.add("hidden");
  document.body.style.animation = "none";
  showSystemToast("SYS_OK: Penghancuran diri dibatalkan. HP Anda aman.");
}

// GLITCH EXPLOSION JOKE (IF COUNTDOWN HITS 0)
function triggerGlitchExplosion() {
  const modal = document.getElementById("destruct-modal");
  modal.classList.add("hidden");
  document.body.style.animation = "none";

  // Replace all text content with binary garbage for a few seconds
  const allHeaders = document.querySelectorAll("h1, h2, h3, .card-desc, p");
  const originalTexts = [];
  
  allHeaders.forEach((el, index) => {
    originalTexts[index] = el.innerHTML;
    let binary = "";
    for(let i=0; i < el.textContent.length; i++) {
      binary += Math.random() > 0.5 ? "0" : "1";
    }
    el.textContent = binary.substring(0, 40); // limit length
    el.style.color = "var(--neon-pink)";
  });

  document.body.style.background = "#ff0000";
  showSystemToast("FATAL_ERROR: SOLDER MENCANTOL! KORSLET!", "danger");

  setTimeout(() => {
    // Reset back to normal
    allHeaders.forEach((el, index) => {
      el.innerHTML = originalTexts[index];
      el.style.color = "";
    });
    document.body.style.background = "";
    showSystemToast("SYS_REBOOT: Sistem pulih kembali dari hubungan arus pendek.");
  }, 4000);
}

// EASTER EGG METHOD
const funnyQuotes = [
  "Baterai kembung adalah pemanis estetika.",
  "Duct tape adalah perekat hardware terbaik di galaksi.",
  "Jika HP tidak panas, berarti Anda kurang nekat.",
  "Warning: Membakar timah solder di kamar tidur meningkatkan IQ hacking Anda.",
  "Samsung DeX adalah pengganti PC Gaming seharga 20 juta.",
  "Apakah Anda sudah mencoba mematikan dan menghidupkan kembali solder Anda?"
];

function triggerEasterEgg() {
  const idx = Math.floor(Math.random() * funnyQuotes.length);
  showSystemToast("💡 TIPS HACKER: " + funnyQuotes[idx]);
}

// SYSTEM TOAST HELPER
function showSystemToast(message, type = "success") {
  const toast = document.getElementById("system-toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  
  if (type === "danger") {
    toast.style.borderColor = "var(--neon-pink)";
    toast.style.color = "var(--neon-pink)";
    toast.style.boxShadow = "5px 5px 0 var(--neon-pink-glow)";
  } else {
    toast.style.borderColor = "var(--terminal-green)";
    toast.style.color = "var(--terminal-green)";
    toast.style.boxShadow = "5px 5px 0 var(--terminal-green-glow)";
  }

  // Device vibration simulation if supported
  if (navigator.vibrate) {
    navigator.vibrate(type === "danger" ? [100, 50, 100] : 30);
  }

  setTimeout(() => {
    toast.classList.add("hidden");
  }, 3500);
}

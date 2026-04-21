/**
 * EcoSense India – Smart Environment Monitoring System
 * app.js – Main Application Script
 * ============================================================
 */

'use strict';

/* ============================================================
   DATA STORE
   ============================================================ */
const STATES = [
  { name:"Andhra Pradesh", abbr:"AP", emoji:"🌿", aqi:142, temp:34, humidity:72, water:68, rainfall:62, cities:["Visakhapatnam","Vijayawada","Tirupati"] },
  { name:"Arunachal Pradesh", abbr:"AR", emoji:"🏔️", aqi:28, temp:18, humidity:82, water:94, rainfall:88, cities:["Itanagar"] },
  { name:"Assam", abbr:"AS", emoji:"🌾", aqi:89, temp:28, humidity:86, water:78, rainfall:91, cities:["Guwahati","Silchar"] },
  { name:"Bihar", abbr:"BR", emoji:"🌻", aqi:224, temp:36, humidity:66, water:44, rainfall:55, cities:["Patna","Gaya"] },
  { name:"Chhattisgarh", abbr:"CG", emoji:"🌲", aqi:98, temp:33, humidity:70, water:72, rainfall:74, cities:["Raipur","Bhilai"] },
  { name:"Goa", abbr:"GA", emoji:"🏖️", aqi:54, temp:31, humidity:88, water:86, rainfall:96, cities:["Panaji","Margao"] },
  { name:"Gujarat", abbr:"GJ", emoji:"🏭", aqi:168, temp:37, humidity:58, water:52, rainfall:32, cities:["Ahmedabad","Surat","Vadodara"] },
  { name:"Haryana", abbr:"HR", emoji:"🌾", aqi:212, temp:38, humidity:48, water:46, rainfall:28, cities:["Gurgaon","Faridabad"] },
  { name:"Himachal Pradesh", abbr:"HP", emoji:"⛰️", aqi:34, temp:14, humidity:68, water:92, rainfall:72, cities:["Shimla","Manali"] },
  { name:"Jharkhand", abbr:"JH", emoji:"⛏️", aqi:147, temp:34, humidity:72, water:58, rainfall:68, cities:["Ranchi","Jamshedpur"] },
  { name:"Karnataka", abbr:"KA", emoji:"🌺", aqi:96, temp:28, humidity:68, water:74, rainfall:78, cities:["Bengaluru","Mysuru","Hubballi"] },
  { name:"Kerala", abbr:"KL", emoji:"🌴", aqi:62, temp:29, humidity:90, water:88, rainfall:94, cities:["Kochi","Thiruvananthapuram","Kozhikode"] },
  { name:"Madhya Pradesh", abbr:"MP", emoji:"🌿", aqi:132, temp:36, humidity:55, water:60, rainfall:58, cities:["Bhopal","Indore","Jabalpur"] },
  { name:"Maharashtra", abbr:"MH", emoji:"🌆", aqi:156, temp:32, humidity:74, water:62, rainfall:72, cities:["Mumbai","Pune","Nagpur"] },
  { name:"Manipur", abbr:"MN", emoji:"🌄", aqi:44, temp:22, humidity:84, water:90, rainfall:86, cities:["Imphal"] },
  { name:"Meghalaya", abbr:"ML", emoji:"🌧️", aqi:32, temp:20, humidity:92, water:96, rainfall:98, cities:["Shillong"] },
  { name:"Mizoram", abbr:"MZ", emoji:"🌿", aqi:26, temp:21, humidity:88, water:94, rainfall:90, cities:["Aizawl"] },
  { name:"Nagaland", abbr:"NL", emoji:"🦅", aqi:30, temp:20, humidity:82, water:92, rainfall:84, cities:["Kohima","Dimapur"] },
  { name:"Odisha", abbr:"OD", emoji:"🌊", aqi:118, temp:35, humidity:78, water:70, rainfall:76, cities:["Bhubaneswar","Cuttack"] },
  { name:"Punjab", abbr:"PB", emoji:"🌾", aqi:198, temp:36, humidity:52, water:54, rainfall:26, cities:["Amritsar","Ludhiana","Chandigarh"] },
  { name:"Rajasthan", abbr:"RJ", emoji:"🏜️", aqi:182, temp:42, humidity:28, water:38, rainfall:14, cities:["Jaipur","Jodhpur","Udaipur"] },
  { name:"Sikkim", abbr:"SK", emoji:"🏔️", aqi:22, temp:12, humidity:80, water:98, rainfall:86, cities:["Gangtok"] },
  { name:"Tamil Nadu", abbr:"TN", emoji:"🌺", aqi:108, temp:34, humidity:76, water:72, rainfall:68, cities:["Chennai","Coimbatore","Madurai","Salem"] },
  { name:"Telangana", abbr:"TS", emoji:"🏙️", aqi:128, temp:36, humidity:64, water:64, rainfall:54, cities:["Hyderabad","Warangal","Hosur"] },
  { name:"Tripura", abbr:"TR", emoji:"🌿", aqi:48, temp:26, humidity:86, water:88, rainfall:88, cities:["Agartala"] },
  { name:"Uttar Pradesh", abbr:"UP", emoji:"🕌", aqi:248, temp:38, humidity:58, water:40, rainfall:48, cities:["Lucknow","Kanpur","Agra","Varanasi"] },
  { name:"Uttarakhand", abbr:"UK", emoji:"⛰️", aqi:58, temp:18, humidity:72, water:88, rainfall:76, cities:["Dehradun","Haridwar"] },
  { name:"West Bengal", abbr:"WB", emoji:"🌸", aqi:174, temp:33, humidity:82, water:56, rainfall:82, cities:["Kolkata","Howrah","Siliguri"] },
];

const CITIES = [
  { name:"Delhi", state:"Delhi", stateCode:"DL", icon:"🏛️", temp:39, humidity:45, aqi:248, wind:12, pollution:"Very Poor", water:38, noise:82, lat:28.6, lng:77.2 },
  { name:"Mumbai", state:"Maharashtra", stateCode:"MH", icon:"🌆", temp:32, humidity:80, aqi:154, wind:18, pollution:"Moderate", water:62, noise:74, lat:19.0, lng:72.8 },
  { name:"Chennai", state:"Tamil Nadu", stateCode:"TN", icon:"🌺", temp:36, humidity:78, aqi:112, wind:14, pollution:"Moderate", water:70, noise:68, lat:13.0, lng:80.2 },
  { name:"Bengaluru", state:"Karnataka", stateCode:"KA", icon:"🌿", temp:28, humidity:65, aqi:94, wind:10, pollution:"Satisfactory", water:74, noise:66, lat:12.9, lng:77.5 },
  { name:"Kolkata", state:"West Bengal", stateCode:"WB", icon:"🌸", temp:34, humidity:82, aqi:178, wind:16, pollution:"Poor", water:52, noise:78, lat:22.5, lng:88.3 },
  { name:"Hyderabad", state:"Telangana", stateCode:"TS", icon:"🏙️", temp:35, humidity:62, aqi:132, wind:11, pollution:"Moderate", water:64, noise:70, lat:17.3, lng:78.4 },
  { name:"Pune", state:"Maharashtra", stateCode:"MH", icon:"🌤️", temp:30, humidity:68, aqi:98, wind:13, pollution:"Satisfactory", water:72, noise:64, lat:18.5, lng:73.8 },
  { name:"Ahmedabad", state:"Gujarat", stateCode:"GJ", icon:"🏭", temp:40, humidity:42, aqi:172, wind:9, pollution:"Poor", water:50, noise:72, lat:23.0, lng:72.5 },
  { name:"Jaipur", state:"Rajasthan", stateCode:"RJ", icon:"🏰", temp:42, humidity:28, aqi:184, wind:8, pollution:"Poor", water:40, noise:68, lat:26.9, lng:75.7 },
  { name:"Lucknow", state:"Uttar Pradesh", stateCode:"UP", icon:"🕌", temp:38, humidity:56, aqi:238, wind:7, pollution:"Very Poor", water:44, noise:76, lat:26.8, lng:80.9 },
  { name:"Kochi", state:"Kerala", stateCode:"KL", icon:"🌴", temp:29, humidity:90, aqi:58, wind:22, pollution:"Good", water:88, noise:58, lat:9.9, lng:76.2 },
  { name:"Coimbatore", state:"Tamil Nadu", stateCode:"TN", icon:"⚙️", temp:33, humidity:72, aqi:104, wind:12, pollution:"Moderate", water:72, noise:64, lat:11.0, lng:76.9 },
  { name:"Madurai", state:"Tamil Nadu", stateCode:"TN", icon:"🛕", temp:37, humidity:70, aqi:118, wind:10, pollution:"Moderate", water:68, noise:66, lat:9.9, lng:78.1 },
  { name:"Hosur", state:"Tamil Nadu", stateCode:"TN", icon:"🏗️", temp:26, humidity:62, aqi:86, wind:14, pollution:"Satisfactory", water:76, noise:60, lat:12.7, lng:77.8 },
];

const ALERTS = [
  { id:1, type:"critical", icon:"🌭", title:"Severe Heat Wave Warning", desc:"Temperatures exceeding 44°C expected in Rajasthan, Haryana, and UP. Public advisory issued.", location:"Rajasthan, Haryana, UP", time:"2 hours ago", tag:"Heat Wave" },
  { id:2, type:"critical", icon:"☁️", title:"Hazardous Air Quality – Delhi", desc:"AQI crossed 350+ in multiple zones. Outdoor activities strongly discouraged.", location:"Delhi NCR", time:"1 hour ago", tag:"Air Pollution" },
  { id:3, type:"critical", icon:"🌊", title:"Flood Risk – Assam Valley", desc:"Brahmaputra river at warning level. Low-lying areas advised to evacuate.", location:"Assam", time:"30 min ago", tag:"Flood Risk" },
  { id:4, type:"warning", icon:"🌧️", title:"Heavy Rain Warning – Mumbai", desc:"IMD predicts 150mm+ rainfall in next 24 hours. Waterlogging expected in low-lying areas.", location:"Mumbai, Thane, Raigad", time:"3 hours ago", tag:"Heavy Rain" },
  { id:5, type:"warning", icon:"💨", title:"Strong Dust Storm Alert – Gujarat", desc:"Wind speeds up to 80 km/h. Dust visibility reduced. Air quality will deteriorate.", location:"Kutch, Ahmedabad", time:"4 hours ago", tag:"Dust Storm" },
  { id:6, type:"warning", icon:"🌡️", title:"High Humidity – Kerala Coast", desc:"Humidity exceeding 95%. Heat index feels like 40°C in coastal areas.", location:"Kerala Coastline", time:"5 hours ago", tag:"High Humidity" },
  { id:7, type:"info", icon:"🌿", title:"Improved AQI – Himachal Pradesh", desc:"Clean air reported with AQI below 40 in Shimla and Manali. Safe for outdoor activities.", location:"Himachal Pradesh", time:"6 hours ago", tag:"Good Air" },
  { id:8, type:"info", icon:"💧", title:"Monsoon Onset – Kerala", desc:"Southwest Monsoon has officially arrived at Kerala coast. Expected to cover entire country by July.", location:"Kerala", time:"8 hours ago", tag:"Monsoon" },
  { id:9, type:"safe", icon:"✅", title:"Safe Zone – Northeast India", desc:"All 8 northeastern states report AQI below 60. Excellent environmental conditions.", location:"Northeast India", time:"1 day ago", tag:"Safe Zone" },
  { id:10, type:"warning", icon:"🏭", title:"Industrial Pollution Spike – Jharkhand", desc:"Industrial emissions in Jamshedpur causing PM2.5 spikes. Local residents advised caution.", location:"Jamshedpur, Dhanbad", time:"12 hours ago", tag:"Industrial" },
];

const PREDICTIONS = [
  { id:"pred-aqi", icon:"💨", metric:"168", label:"AQI Tomorrow (Delhi)", trend:"up", trendLabel:"+14 from today", confidence:82, type:"pred-aqi" },
  { id:"pred-rain", icon:"🌧️", metric:"68%", label:"Rain Chance (Next 3 Days)", trend:"up", trendLabel:"↑ Monsoon approaching", confidence:91, type:"pred-rain" },
  { id:"pred-heat", icon:"🔥", metric:"+3.2°C", label:"Heat Increase (Next 3 Days)", trend:"up", trendLabel:"Peak on Wednesday", confidence:77, type:"pred-heat" },
  { id:"pred-pollution", icon:"🏭", metric:"Worsening", label:"Pollution Trend (Next Week)", trend:"up", trendLabel:"PM2.5 rising in IGP", confidence:85, type:"pred-pollution" },
  { id:"pred-water", icon:"💧", metric:"Stable", label:"Water Quality Forecast", trend:"stable", trendLabel:"No significant change", confidence:70, type:"pred-aqi" },
  { id:"pred-aqi2", icon:"🌿", metric:"42 AQI", label:"Cleanest City Tomorrow", trend:"down", trendLabel:"Sikkim – Gangtok", confidence:88, type:"pred-rain" },
];

const HEALTH_TIPS = {
  good: [
    { icon:"🏃", title:"Safe for Jogging", desc:"Air quality is excellent! Ideal conditions for outdoor exercise, morning runs, and cycling.", priority:"optional" },
    { icon:"🌳", title:"Enjoy Outdoors", desc:"Perfect day for parks, gardens, and outdoor activities. No restrictions needed.", priority:"optional" },
    { icon:"💧", title:"Stay Hydrated", desc:"Drink 2–3 liters of water daily. Carry water bottles when outdoors.", priority:"optional" },
    { icon:"😊", title:"All Clear", desc:"No special precautions needed. Excellent environmental conditions today.", priority:"optional" },
  ],
  satisfactory: [
    { icon:"💧", title:"Stay Hydrated", desc:"Drink plenty of water, especially if spending time outdoors in warm conditions.", priority:"optional" },
    { icon:"🚶", title:"Light Activity OK", desc:"Moderate outdoor activity is fine. Sensitive individuals may feel minor discomfort.", priority:"optional" },
    { icon:"🌬️", title:"Ventilate Indoors", desc:"Open windows to allow natural ventilation in the morning and evening.", priority:"optional" },
    { icon:"👁️", title:"Watch for Symptoms", desc:"Monitor for eye irritation or mild breathing discomfort. Usually not serious.", priority:"moderate" },
  ],
  moderate: [
    { icon:"😷", title:"Wear a Mask", desc:"Use N95 mask during outdoor activities. Especially important near traffic-dense areas.", priority:"moderate" },
    { icon:"🏠", title:"Limit Outdoor Time", desc:"Reduce time spent outdoors, especially in the afternoon when pollution peaks.", priority:"moderate" },
    { icon:"💧", title:"Stay Hydrated", desc:"Drink 3+ liters of water. Helps flush pollutants and manage heat stress.", priority:"moderate" },
    { icon:"🚗", title:"Avoid Traffic Areas", desc:"Stay away from highways, industrial zones, and construction sites.", priority:"urgent" },
    { icon:"🪟", title:"Use Air Purifier", desc:"Run HEPA air purifiers indoors. Keep windows closed during peak traffic hours.", priority:"moderate" },
    { icon:"🧒", title:"Protect Children", desc:"Keep children indoors during peak afternoon hours. Avoid school playgrounds.", priority:"urgent" },
  ],
  poor: [
    { icon:"😷", title:"Wear N95 Mask", desc:"N95 or higher masks are mandatory for any outdoor exposure. Change every 8 hours.", priority:"urgent" },
    { icon:"🏠", title:"Indoor Recommended", desc:"Avoid all non-essential outdoor activities. Work from home if possible.", priority:"urgent" },
    { icon:"🪟", title:"Seal Windows", desc:"Keep windows and doors shut. Use air purifiers with HEPA filters at high setting.", priority:"urgent" },
    { icon:"🏥", title:"Medical Alert", desc:"Asthma/COPD patients must carry inhalers. Seek immediate care if breathing worsens.", priority:"urgent" },
    { icon:"🚫", title:"No Exercise Outside", desc:"Cancel outdoor workouts, morning walks, and cycling. Exercise indoors only.", priority:"urgent" },
    { icon:"💊", title:"Medication Ready", desc:"Ensure respiratory medications are stocked. Consult doctor if symptoms develop.", priority:"urgent" },
  ],
};

const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const WEEKDAYS = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

/* ============================================================
   UTILITY FUNCTIONS
   ============================================================ */
function getAqiCategory(aqi) {
  if (aqi <= 50) return { label:"Good", cls:"good" };
  if (aqi <= 100) return { label:"Satisfactory", cls:"satisfactory" };
  if (aqi <= 200) return { label:"Moderate", cls:"moderate" };
  if (aqi <= 300) return { label:"Poor", cls:"poor" };
  if (aqi <= 400) return { label:"Very Poor", cls:"very-poor" };
  return { label:"Severe", cls:"severe" };
}

function getAqiColor(aqi) {
  if (aqi <= 50) return "#00c853";
  if (aqi <= 100) return "#8bc34a";
  if (aqi <= 200) return "#ffc107";
  if (aqi <= 300) return "#f44336";
  if (aqi <= 400) return "#9c27b0";
  return "#37474f";
}

function getStateColor(aqi) {
  if (aqi <= 50) return { bg:"rgba(0,200,83,0.85)", text:"#fff" };
  if (aqi <= 100) return { bg:"rgba(139,195,74,0.85)", text:"#fff" };
  if (aqi <= 200) return { bg:"rgba(255,193,7,0.9)", text:"#333" };
  if (aqi <= 300) return { bg:"rgba(244,67,54,0.85)", text:"#fff" };
  return { bg:"rgba(156,39,176,0.85)", text:"#fff" };
}

function getPollutionClass(aqi) {
  if (aqi <= 50) return "fill-good";
  if (aqi <= 100) return "fill-good";
  if (aqi <= 200) return "fill-moderate";
  if (aqi <= 300) return "fill-poor";
  return "fill-vp";
}

function formatTime(d) {
  return d.toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' });
}

function formatDate(d) {
  return d.toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' });
}

function randomBetween(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function showToast(msg, type = "success") {
  const container = document.getElementById("toastContainer");
  const toast = document.createElement("div");
  toast.className = `toast toast-${type}`;
  const icons = { success:"✅", error:"❌", warn:"⚠️", info:"ℹ️" };
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || "ℹ️"}</span>
    <span class="toast-msg">${msg}</span>
    <button class="toast-close" onclick="this.parentElement.remove()">✕</button>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.classList.add("hiding");
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  const dur = 1600;
  const step = 16;
  const steps = Math.floor(dur / step);
  let current = 0;
  const timer = setInterval(() => {
    current += Math.ceil(target / steps);
    if (current >= target) { current = target; clearInterval(timer); }
    el.textContent = current.toLocaleString();
  }, step);
}

/* ============================================================
   NAVIGATION
   ============================================================ */
function initNavigation() {
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".section");

  function activateSection(id) {
    sections.forEach(s => s.classList.remove("active"));
    navLinks.forEach(l => l.classList.remove("active"));
    const target = document.getElementById(id);
    if (target) { target.classList.add("active"); window.scrollTo(0, 0); }
    const navLink = document.getElementById(`nav-${id}`);
    if (navLink) navLink.classList.add("active");
  }

  navLinks.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const sec = link.dataset.section;
      activateSection(sec);
      closeSidebar();
    });
  });

  document.querySelectorAll("a[href^='#']").forEach(a => {
    a.addEventListener("click", e => {
      const sec = a.getAttribute("href").slice(1);
      if (document.getElementById(sec)) {
        e.preventDefault();
        activateSection(sec);
      }
    });
  });
}

/* ── Sidebar Toggle ── */
function initSidebar() {
  const hamburger = document.getElementById("hamburger");
  const sidebar = document.getElementById("sidebar");
  const overlay = document.getElementById("sidebarOverlay");

  hamburger.addEventListener("click", () => {
    sidebar.classList.toggle("open");
    overlay.classList.toggle("show");
  });

  overlay.addEventListener("click", closeSidebar);
}

function closeSidebar() {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarOverlay").classList.remove("show");
}

/* ============================================================
   THEME TOGGLE
   ============================================================ */
function initTheme() {
  const btn = document.getElementById("themeToggle");
  const html = document.documentElement;
  const saved = localStorage.getItem("ecosense-theme") || "light";
  html.setAttribute("data-theme", saved);
  btn.textContent = saved === "dark" ? "☀️" : "🌙";

  btn.addEventListener("click", () => {
    const isDark = html.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    html.setAttribute("data-theme", next);
    btn.textContent = next === "dark" ? "☀️" : "🌙";
    localStorage.setItem("ecosense-theme", next);
    showToast(`${next === "dark" ? "Dark" : "Light"} mode activated`, "info");
    // Redraw charts for new theme
    setTimeout(initCharts, 100);
  });
}

/* ============================================================
   LIVE CLOCK & REFRESH
   ============================================================ */
function initClock() {
  const el = document.getElementById("lastUpdated");
  function update() {
    const now = new Date();
    el.textContent = `Updated ${formatTime(now)}, ${formatDate(now)}`;
  }
  update();
  setInterval(update, 60000);
}

function initRefresh() {
  const btn = document.getElementById("refreshBtn");
  btn.addEventListener("click", () => {
    btn.classList.add("spinning");
    showToast("Refreshing live data from sensors…", "info");
    setTimeout(() => {
      btn.classList.remove("spinning");
      showToast("Data refreshed successfully! ✅", "success");
      // Simulate data fluctuations
      CITIES.forEach(c => {
        c.aqi += randomBetween(-8, 8);
        c.temp += randomBetween(-1, 1);
        c.aqi = Math.max(20, Math.min(400, c.aqi));
      });
      renderCityGrid();
      renderStateTable();
      initCharts();
      document.getElementById("lastUpdated").textContent = `Updated ${formatTime(new Date())}`;
    }, 2200);
  });
}

/* ============================================================
   DOWNLOAD REPORT
   ============================================================ */
function initDownload() {
  document.getElementById("downloadBtn").addEventListener("click", () => {
    showToast("Generating PDF report… (simulated)", "info");
    setTimeout(() => {
      const content = [
        "EcoSense India – Environmental Report",
        "Generated: " + new Date().toLocaleString("en-IN"),
        "=".repeat(50),
        "\nNATIONAL SUMMARY",
        `National Env Score: 72/100`,
        `Average AQI: 147 (Moderate)`,
        `Average Temperature: 32°C`,
        `Cities Monitored: 748`,
        `Active Alerts: 12`,
        "\nCITY WISE DATA",
        ...CITIES.map(c => `${c.name} (${c.state}): AQI ${c.aqi}, Temp ${c.temp}°C, Humidity ${c.humidity}%`),
        "\nGenerated by EcoSense India v2.1.0",
      ].join("\n");

      const blob = new Blob([content], { type:"text/plain" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `EcoSense_India_Report_${Date.now()}.txt`;
      a.click();
      showToast("Report downloaded!", "success");
    }, 1500);
  });
}

/* ============================================================
   KPI DASHBOARD
   ============================================================ */
function initKPIs() {
  document.querySelectorAll(".counter").forEach(el => animateCounter(el));
  // Ring animation
  setTimeout(() => {
    const ring = document.getElementById("ringFill");
    if (ring) ring.setAttribute("stroke-dasharray", "72, 100");
  }, 300);
}

/* ============================================================
   STATE TABLE
   ============================================================ */
function renderStateTable() {
  const tbody = document.getElementById("stateTableBody");
  const filter = document.getElementById("stateFilterSelect")?.value || "all";
  let rows = [...STATES];

  if (filter === "good") rows = rows.filter(s => s.aqi <= 100);
  else if (filter === "moderate") rows = rows.filter(s => s.aqi > 100 && s.aqi <= 200);
  else if (filter === "poor") rows = rows.filter(s => s.aqi > 200);

  tbody.innerHTML = rows.map((s, i) => {
    const cat = getAqiCategory(s.aqi);
    return `<tr style="animation-delay:${i * 0.04}s">
      <td><strong>${s.emoji} ${s.name}</strong></td>
      <td><span class="aqi-pill ${cat.cls}">${s.aqi} – ${cat.label}</span></td>
      <td>${s.temp}°C</td>
      <td>${s.humidity}%</td>
      <td>
        <div style="display:flex;align-items:center;gap:8px">
          <div class="pollution-bar" style="width:80px">
            <div class="pollution-bar-fill ${s.water >= 70 ? 'fill-good' : s.water >= 50 ? 'fill-moderate' : 'fill-poor'}" style="width:${s.water}%"></div>
          </div>
          <span>${s.water}/100</span>
        </div>
      </td>
      <td><span class="kpi-status ${cat.cls === 'good' || cat.cls === 'satisfactory' ? 'good' : cat.cls === 'moderate' ? 'moderate' : 'danger'}">${cat.cls === 'good' ? '🟢 Clean' : cat.cls === 'satisfactory' ? '🟡 Good' : cat.cls === 'moderate' ? '🟠 Moderate' : '🔴 Polluted'}</span></td>
    </tr>`;
  }).join("");
}

function initStateFilter() {
  const sel = document.getElementById("stateFilterSelect");
  if (sel) sel.addEventListener("change", renderStateTable);
}

/* ============================================================
   INDIA MAP (Grid-based)
   ============================================================ */
function initMap() {
  const wrapper = document.getElementById("mapSvgWrapper");
  const chipsContainer = document.getElementById("stateChips");

  // Sort states by AQI for interesting layout
  const layoutStates = [...STATES].sort((a, b) => a.name.localeCompare(b.name));

  // Grid-based map
  const grid = document.createElement("div");
  grid.className = "state-grid-map";

  layoutStates.forEach(state => {
    const col = getStateColor(state.aqi);
    const block = document.createElement("div");
    block.className = "state-block";
    block.style.backgroundColor = col.bg;
    block.style.color = col.text;
    block.title = `${state.name} – AQI: ${state.aqi}`;
    block.innerHTML = `<span class="block-abbr">${state.abbr}</span><span>${state.aqi}</span>`;
    block.addEventListener("click", () => showStateDetail(state, block));
    grid.appendChild(block);
  });

  wrapper.appendChild(grid);

  // State Chips
  STATES.forEach(state => {
    const chip = document.createElement("span");
    chip.className = "state-chip";
    chip.textContent = state.abbr;
    chip.title = state.name;
    chip.addEventListener("click", () => {
      document.querySelectorAll(".state-chip").forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      showStateDetail(state, null);
    });
    chipsContainer.appendChild(chip);
  });
}

function showStateDetail(state, blockEl) {
  if (blockEl) {
    document.querySelectorAll(".state-block").forEach(b => b.classList.remove("selected"));
    blockEl.classList.add("selected");
  }

  document.getElementById("stateDetailPlaceholder").classList.add("hidden");
  const content = document.getElementById("stateDetailContent");
  content.classList.remove("hidden");

  const cat = getAqiCategory(state.aqi);
  document.getElementById("detailStateFlag").textContent = state.emoji;
  document.getElementById("detailStateName").textContent = state.name;

  const badge = document.getElementById("detailAqiBadge");
  badge.textContent = `AQI ${state.aqi} – ${cat.label}`;
  badge.className = `aqi-badge aqi-pill ${cat.cls}`;

  const metricsGrid = document.getElementById("stateMetricsGrid");
  const metrics = [
    { label:"Temperature", val: state.temp + "°C", icon:"🌡️" },
    { label:"Humidity", val: state.humidity + "%", icon:"💧" },
    { label:"Rainfall", val: state.rainfall + "%", icon:"🌧️" },
    { label:"Water Quality", val: state.water + "/100", icon:"🚰" },
  ];
  metricsGrid.innerHTML = metrics.map(m => `
    <div class="state-metric-item">
      <div class="metric-label">${m.icon} ${m.label}</div>
      <div class="metric-val">${m.val}</div>
    </div>
  `).join("");

  const citiesList = document.getElementById("stateCitiesList");
  citiesList.innerHTML = `<p style="font-size:12px;color:var(--text3);margin-bottom:8px;font-weight:600;">MAJOR CITIES</p>` +
    state.cities.map(c => `<span class="city-chip">${c}</span>`).join("");
}

/* ============================================================
   CITY GRID
   ============================================================ */
function renderCityGrid() {
  const grid = document.getElementById("cityGrid");
  const searchVal = document.getElementById("citySearch")?.value.toLowerCase() || "";
  const pollFilter = document.getElementById("pollutionFilter")?.value || "all";
  const sortVal = document.getElementById("sortFilter")?.value || "name";

  let cities = [...CITIES];

  // Search
  if (searchVal) cities = cities.filter(c =>
    c.name.toLowerCase().includes(searchVal) || c.state.toLowerCase().includes(searchVal)
  );

  // Filter
  if (pollFilter !== "all") {
    cities = cities.filter(c => {
      const cat = getAqiCategory(c.aqi);
      return cat.cls === pollFilter || (pollFilter === "poor" && (cat.cls === "poor" || cat.cls === "very-poor" || cat.cls === "severe"));
    });
  }

  // Sort
  if (sortVal === "name") cities.sort((a, b) => a.name.localeCompare(b.name));
  else if (sortVal === "aqi-asc") cities.sort((a, b) => a.aqi - b.aqi);
  else if (sortVal === "aqi-desc") cities.sort((a, b) => b.aqi - a.aqi);
  else if (sortVal === "temp") cities.sort((a, b) => b.temp - a.temp);

  document.getElementById("cityCount").textContent = `${cities.length} cities`;

  if (cities.length === 0) {
    grid.innerHTML = `<div class="no-results" style="grid-column:1/-1"><span>🔍</span>No cities match your search.</div>`;
    return;
  }

  grid.innerHTML = cities.map((c, i) => {
    const cat = getAqiCategory(c.aqi);
    const pollPct = Math.min((c.aqi / 400) * 100, 100);
    const pollFillCls = getPollutionClass(c.aqi);
    return `
    <div class="city-card" style="animation-delay:${i * 0.06}s" onclick="openCityModal('${c.name}')">
      <div class="city-card-header">
        <div>
          <div class="city-name">${c.icon} ${c.name}</div>
          <div class="city-state">${c.state}</div>
        </div>
        <div class="city-aqi-badge">${c.aqi} AQI</div>
      </div>
      <div class="city-metrics">
        <div class="city-metric">
          <div class="city-metric-icon">🌡️</div>
          <div class="city-metric-val">${c.temp}°C</div>
          <div class="city-metric-label">Temp</div>
        </div>
        <div class="city-metric">
          <div class="city-metric-icon">💧</div>
          <div class="city-metric-val">${c.humidity}%</div>
          <div class="city-metric-label">Humidity</div>
        </div>
        <div class="city-metric">
          <div class="city-metric-icon">💨</div>
          <div class="city-metric-val">${c.wind} km/h</div>
          <div class="city-metric-label">Wind</div>
        </div>
      </div>
      <div class="pollution-bar-wrapper">
        <div class="pollution-label">
          <span>Pollution Level: ${c.pollution}</span>
          <span>${c.aqi}/400</span>
        </div>
        <div class="pollution-bar">
          <div class="pollution-bar-fill ${pollFillCls}" style="width:${pollPct}%"></div>
        </div>
      </div>
      <div class="city-extra">
        <div class="city-extra-item">🚰 Water: <strong>${c.water}/100</strong></div>
        <div class="city-extra-item">🔊 Noise: <strong>${c.noise} dB</strong></div>
      </div>
    </div>`;
  }).join("");
}

function initCityFilters() {
  ["citySearch","pollutionFilter","sortFilter"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener("input", renderCityGrid);
    if (el) el.addEventListener("change", renderCityGrid);
  });
}

/* ── City Modal ── */
function openCityModal(name) {
  const city = CITIES.find(c => c.name === name);
  if (!city) return;

  const cat = getAqiCategory(city.aqi);
  const healthKey = cat.cls === "good" ? "good" : cat.cls === "satisfactory" ? "satisfactory" : cat.cls === "moderate" ? "moderate" : "poor";
  const tip = HEALTH_TIPS[healthKey]?.[0];

  document.getElementById("cityModalContent").innerHTML = `
    <div class="modal-city-header">
      <div class="modal-city-icon">${city.icon}</div>
      <div>
        <div class="modal-city-name">${city.name}</div>
        <div class="modal-city-state">${city.state} &nbsp; <span class="aqi-pill ${cat.cls}">${city.aqi} – ${cat.label}</span></div>
      </div>
    </div>
    <div class="modal-metrics">
      <div class="modal-metric">
        <div class="modal-metric-icon">🌡️</div>
        <div class="modal-metric-val" style="color:#f44336">${city.temp}°C</div>
        <div class="modal-metric-label">Temperature</div>
      </div>
      <div class="modal-metric">
        <div class="modal-metric-icon">💧</div>
        <div class="modal-metric-val" style="color:#1565c0">${city.humidity}%</div>
        <div class="modal-metric-label">Humidity</div>
      </div>
      <div class="modal-metric">
        <div class="modal-metric-icon">💨</div>
        <div class="modal-metric-val" style="color:var(--primary)">${city.aqi}</div>
        <div class="modal-metric-label">AQI</div>
      </div>
      <div class="modal-metric">
        <div class="modal-metric-icon">🌬️</div>
        <div class="modal-metric-val">${city.wind} km/h</div>
        <div class="modal-metric-label">Wind Speed</div>
      </div>
      <div class="modal-metric">
        <div class="modal-metric-icon">🚰</div>
        <div class="modal-metric-val">${city.water}/100</div>
        <div class="modal-metric-label">Water Quality</div>
      </div>
      <div class="modal-metric">
        <div class="modal-metric-icon">🔊</div>
        <div class="modal-metric-val">${city.noise} dB</div>
        <div class="modal-metric-label">Noise Level</div>
      </div>
    </div>
    ${tip ? `<div class="modal-health-tip">
      <strong>${tip.icon} Health Tip:</strong> ${tip.desc}
    </div>` : ""}
  `;

  document.getElementById("cityModal").classList.add("open");
}

function initModal() {
  document.getElementById("modalClose").addEventListener("click", () => {
    document.getElementById("cityModal").classList.remove("open");
  });
  document.getElementById("cityModal").addEventListener("click", e => {
    if (e.target === e.currentTarget) e.currentTarget.classList.remove("open");
  });
}

/* ============================================================
   ALERTS
   ============================================================ */
function renderAlerts(filter = "all") {
  const list = document.getElementById("alertsList");
  let alerts = filter === "all" ? ALERTS : ALERTS.filter(a => a.type === filter || (filter === "info" && a.type === "safe"));

  if (alerts.length === 0) {
    list.innerHTML = `<div class="no-results"><span>✅</span>No alerts for this category.</div>`;
    return;
  }

  list.innerHTML = alerts.map((a, i) => `
    <div class="alert-item alert-${a.type}" style="animation-delay:${i * 0.06}s">
      <div class="alert-icon-wrap">${a.icon}</div>
      <div class="alert-body">
        <div class="alert-title">${a.title}</div>
        <div class="alert-desc">${a.desc}</div>
        <div class="alert-meta">
          <span class="alert-tag">${a.tag}</span>
          <span class="alert-tag" style="background:transparent;border:1px solid var(--border)">📍 ${a.location}</span>
          <span class="alert-time">🕐 ${a.time}</span>
        </div>
      </div>
    </div>
  `).join("");
}

function initAlerts() {
  renderAlerts();
  document.querySelectorAll(".alert-filter-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".alert-filter-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderAlerts(btn.dataset.filter);
    });
  });

  // Alert stats donut
  const counts = { critical:0, warning:0, info:0, safe:0 };
  ALERTS.forEach(a => counts[a.type]++);
  const ctx = document.getElementById("alertDonutChart");
  if (ctx) {
    new Chart(ctx, {
      type: "doughnut",
      data: {
        labels: ["Critical","Warning","Info","Safe"],
        datasets: [{
          data: [counts.critical, counts.warning, counts.info, counts.safe],
          backgroundColor: ["#f44336","#ff9800","#2196f3","#4caf50"],
          borderWidth: 3,
          borderColor: getComputedStyle(document.documentElement).getPropertyValue("--card-bg") || "#fff",
        }]
      },
      options: {
        responsive: true,
        cutout: "65%",
        plugins: { legend: { display: false } }
      }
    });
  }

  // Stats list
  const statList = document.getElementById("alertStatList");
  const items = [
    { label:"Critical", count: counts.critical, color:"#f44336" },
    { label:"Warning", count: counts.warning, color:"#ff9800" },
    { label:"Info", count: counts.info, color:"#2196f3" },
    { label:"Safe Zones", count: counts.safe, color:"#4caf50" },
  ];
  statList.innerHTML = items.map(i => `
    <div class="alert-stat-item">
      <span style="display:flex;align-items:center;gap:8px">
        <span class="alert-stat-dot" style="background:${i.color}"></span>
        ${i.label}
      </span>
      <strong>${i.count}</strong>
    </div>
  `).join("");
}

/* ============================================================
   PREDICTIONS
   ============================================================ */
function initPredictions() {
  const grid = document.getElementById("predictionGrid");
  grid.innerHTML = PREDICTIONS.map((p, i) => {
    const trendIcon = p.trend === "up" ? "↑" : p.trend === "down" ? "↓" : "→";
    const trendCls = p.trend === "up" ? "trend-up" : p.trend === "down" ? "trend-down" : "trend-stable";
    return `
    <div class="prediction-card ${p.type}" style="animation-delay:${i * 0.1}s">
      <div class="prediction-icon">${p.icon}</div>
      <div class="prediction-metric">${p.metric}</div>
      <div class="prediction-label">${p.label}</div>
      <div class="prediction-trend">
        <span class="${trendCls}">${trendIcon}</span>
        <span>${p.trendLabel}</span>
      </div>
      <div class="confidence-bar">
        <div class="confidence-label">
          <span>AI Confidence</span>
          <span>${p.confidence}%</span>
        </div>
        <div class="conf-bar">
          <div class="conf-fill" style="width:${p.confidence}%"></div>
        </div>
      </div>
    </div>`;
  }).join("");

  // 7-day forecast
  render7DayForecast("Delhi");
  document.getElementById("forecastCity").addEventListener("change", e => render7DayForecast(e.target.value));
}

function render7DayForecast(city) {
  const cityData = CITIES.find(c => c.name === city) || CITIES[0];
  const icons = ["☀️","🌤️","⛅","🌦️","🌧️","🌤️","☀️"];
  const row = document.getElementById("forecastRow");
  row.innerHTML = WEEKDAYS.map((day, i) => {
    const tempOffset = randomBetween(-3, 4);
    const aqiOffset = randomBetween(-20, 20);
    return `
    <div class="forecast-day">
      <div class="fc-label">${day}</div>
      <div class="fc-icon">${icons[i]}</div>
      <div class="fc-temp">${cityData.temp + tempOffset}°C</div>
      <div class="fc-aqi">AQI ${Math.max(20, cityData.aqi + aqiOffset)}</div>
    </div>`;
  }).join("");
}

/* ============================================================
   CHARTS
   ============================================================ */
let chartInstances = {};

function destroyChart(id) {
  if (chartInstances[id]) {
    chartInstances[id].destroy();
    delete chartInstances[id];
  }
}

function getChartColors() {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  return {
    gridColor: isDark ? "rgba(255,255,255,0.06)" : "rgba(0,0,0,0.05)",
    textColor: isDark ? "#b3c0cc" : "#4a5568",
  };
}

function initCharts() {
  const { gridColor, textColor } = getChartColors();

  // ── AQI Trend Chart ──
  destroyChart("aqiTrend");
  const delhiAqi = [245, 218, 188, 165, 142, 108, 92, 85, 118, 196, 228, 252];
  const mumbaiAqi = [135, 128, 112, 94, 78, 65, 58, 62, 88, 128, 142, 148];
  const chennaiAqi = [98, 92, 85, 74, 68, 60, 55, 58, 76, 95, 108, 112];
  const aqiDatasets = {
    Delhi: { data: delhiAqi, color:"#f44336" },
    Mumbai: { data: mumbaiAqi, color:"#2196f3" },
    Chennai: { data: chennaiAqi, color:"#ff9800" },
  };
  const aCity = document.getElementById("aqiCitySelect")?.value || "Delhi";
  const aData = aqiDatasets[aCity];
  const aqiCtx = document.getElementById("aqiTrendChart");
  if (aqiCtx) {
    chartInstances.aqiTrend = new Chart(aqiCtx, {
      type:"line",
      data: {
        labels: MONTHS,
        datasets: [{
          label:"AQI",
          data: aData.data,
          borderColor: aData.color,
          backgroundColor: aData.color + "22",
          fill: true,
          tension: 0.4,
          pointRadius: 4,
          pointHoverRadius: 7,
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: true,
        scales: {
          x: { grid: { color: gridColor }, ticks: { color: textColor } },
          y: { grid: { color: gridColor }, ticks: { color: textColor }, min: 0 }
        },
        plugins: { legend: { labels: { color: textColor } } }
      }
    });
  }

  document.getElementById("aqiCitySelect")?.addEventListener("change", initCharts);

  // ── Temperature Trend ──
  destroyChart("tempTrend");
  const tempCtx = document.getElementById("tempTrendChart");
  if (tempCtx) {
    chartInstances.tempTrend = new Chart(tempCtx, {
      type:"line",
      data: {
        labels: MONTHS,
        datasets: [
          {
            label:"North India",
            data:[18,22,28,36,42,44,40,38,35,30,24,18],
            borderColor:"#f44336", backgroundColor:"#f4433620",
            fill:true, tension:0.4
          },
          {
            label:"South India",
            data:[26,28,31,34,36,32,28,27,28,29,28,26],
            borderColor:"#ff9800", backgroundColor:"#ff980020",
            fill:true, tension:0.4
          },
          {
            label:"Northeast",
            data:[12,14,19,24,26,28,29,28,26,22,17,12],
            borderColor:"#4caf50", backgroundColor:"#4caf5020",
            fill:true, tension:0.4
          }
        ]
      },
      options: {
        responsive:true, maintainAspectRatio:true,
        scales: {
          x: { grid:{color:gridColor}, ticks:{color:textColor} },
          y: { grid:{color:gridColor}, ticks:{color:textColor, callback: v => v+"°C"} }
        },
        plugins: { legend:{labels:{color:textColor}} }
      }
    });
  }

  // ── State AQI Comparison Bar ──
  destroyChart("stateComp");
  const top8 = [...STATES].sort((a,b) => b.aqi - a.aqi).slice(0,10);
  const stateCtx = document.getElementById("stateCompChart");
  if (stateCtx) {
    chartInstances.stateComp = new Chart(stateCtx, {
      type:"bar",
      data: {
        labels: top8.map(s => s.abbr),
        datasets: [{
          label:"AQI",
          data: top8.map(s => s.aqi),
          backgroundColor: top8.map(s => getAqiColor(s.aqi)),
          borderRadius: 6,
        }]
      },
      options: {
        responsive:true, maintainAspectRatio:true,
        scales: {
          x:{grid:{color:gridColor}, ticks:{color:textColor}},
          y:{grid:{color:gridColor}, ticks:{color:textColor}, min:0}
        },
        plugins: { legend:{labels:{color:textColor}} }
      }
    });
  }

  // ── Pollution Donut ──
  destroyChart("pollutionDonut");
  const pollCounts = { Good:0, Satisfactory:0, Moderate:0, Poor:0, "Very Poor":0 };
  STATES.forEach(s => {
    const cat = getAqiCategory(s.aqi);
    if (cat.label in pollCounts) pollCounts[cat.label]++;
    else pollCounts["Very Poor"]++;
  });
  const donutCtx = document.getElementById("pollutionDonutChart");
  if (donutCtx) {
    const pollColors = ["#00c853","#8bc34a","#ffc107","#f44336","#9c27b0"];
    chartInstances.pollutionDonut = new Chart(donutCtx, {
      type:"doughnut",
      data: {
        labels: Object.keys(pollCounts),
        datasets:[{
          data: Object.values(pollCounts),
          backgroundColor: pollColors,
          borderWidth: 3,
          borderColor: document.documentElement.getAttribute("data-theme") === "dark" ? "#1c2333" : "#fff"
        }]
      },
      options: {
        responsive:true,
        cutout:"60%",
        plugins:{legend:{display:false}}
      }
    });
  }

  // Donut legend
  const legend = document.getElementById("donutLegend");
  const donutColors = ["#00c853","#8bc34a","#ffc107","#f44336","#9c27b0"];
  const donutLabels = Object.keys(pollCounts);
  if (legend) {
    legend.innerHTML = donutLabels.map((l, i) => `
      <div class="donut-legend-item">
        <div class="donut-legend-dot" style="background:${donutColors[i]}"></div>
        <span>${l} (${Object.values(pollCounts)[i]})</span>
      </div>
    `).join("");
  }
}

/* ============================================================
   HEALTH TIPS
   ============================================================ */
function initHealth() {
  const sel = document.getElementById("healthCitySelect");
  CITIES.forEach(c => {
    const opt = document.createElement("option");
    opt.value = c.name;
    opt.textContent = `${c.icon} ${c.name}`;
    sel.appendChild(opt);
  });

  sel.addEventListener("change", () => {
    const city = CITIES.find(c => c.name === sel.value);
    if (!city) return;
    const cat = getAqiCategory(city.aqi);
    const healthKey = cat.cls === "good" ? "good" : cat.cls === "satisfactory" ? "satisfactory" : cat.cls === "moderate" ? "moderate" : "poor";
    const tips = HEALTH_TIPS[healthKey] || HEALTH_TIPS.moderate;
    renderHealthCards(tips, city, cat);
  });

  // Default render
  const def = CITIES[0];
  const defCat = getAqiCategory(def.aqi);
  const defKey = "poor";
  renderHealthCards(HEALTH_TIPS[defKey], def, defCat);
}

function renderHealthCards(tips, city, cat) {
  const display = document.getElementById("selectedAqiDisplay");
  display.innerHTML = `${city.icon} ${city.name} &nbsp; <span class="aqi-pill ${cat.cls}">${city.aqi} – ${cat.label}</span>`;

  const grid = document.getElementById("healthCardsGrid");
  grid.innerHTML = tips.map((t, i) => `
    <div class="health-card" style="animation-delay:${i * 0.08}s">
      <div class="health-card-icon">${t.icon}</div>
      <div class="health-card-title">${t.title}</div>
      <div class="health-card-desc">${t.desc}</div>
      <span class="health-card-priority priority-${t.priority}">${t.priority === 'urgent' ? '🔴 Urgent' : t.priority === 'moderate' ? '🟠 Recommended' : '🟢 Optional'}</span>
    </div>
  `).join("");
}

/* ============================================================
   GLOBAL SEARCH
   ============================================================ */
function initSearch() {
  const input = document.getElementById("globalSearch");
  const dropdown = document.getElementById("searchDropdown");

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q || q.length < 2) { dropdown.classList.remove("show"); return; }

    const cityMatches = CITIES.filter(c =>
      c.name.toLowerCase().includes(q) || c.state.toLowerCase().includes(q)
    );
    const stateMatches = STATES.filter(s =>
      s.name.toLowerCase().includes(q) || s.abbr.toLowerCase().includes(q)
    ).slice(0, 5);

    if (!cityMatches.length && !stateMatches.length) {
      dropdown.innerHTML = `<div class="dropdown-item">No results found</div>`;
      dropdown.classList.add("show");
      return;
    }

    dropdown.innerHTML = [
      ...cityMatches.map(c => `<div class="dropdown-item" data-type="city" data-name="${c.name}">
        ${c.icon} <span><strong>${c.name}</strong> <small style="color:var(--text3)">${c.state}</small></span>
        <span class="aqi-pill ${getAqiCategory(c.aqi).cls}" style="font-size:10px;margin-left:auto">${c.aqi}</span>
      </div>`),
      ...stateMatches.map(s => `<div class="dropdown-item" data-type="state" data-name="${s.name}">
        ${s.emoji} <span><strong>${s.name}</strong> <small style="color:var(--text3)">State</small></span>
        <span class="aqi-pill ${getAqiCategory(s.aqi).cls}" style="font-size:10px;margin-left:auto">${s.aqi}</span>
      </div>`)
    ].join("");

    dropdown.querySelectorAll(".dropdown-item").forEach(item => {
      item.addEventListener("click", () => {
        input.value = "";
        dropdown.classList.remove("show");
        if (item.dataset.type === "city") {
          // Navigate to cities section and open modal
          document.querySelector("[data-section='cities']").click();
          setTimeout(() => openCityModal(item.dataset.name), 300);
        } else {
          // Navigate to map
          document.querySelector("[data-section='map']").click();
          const state = STATES.find(s => s.name === item.dataset.name);
          if (state) setTimeout(() => showStateDetail(state, null), 300);
        }
      });
    });

    dropdown.classList.add("show");
  });

  document.addEventListener("click", e => {
    if (!e.target.closest(".search-wrapper")) dropdown.classList.remove("show");
  });
}

/* ============================================================
   AUTO NOTIFICATIONS
   ============================================================ */
function initAutoNotifications() {
  const msgs = [
    ["⚠️ High pollution detected in Delhi NCR region", "warn"],
    ["🌧️ Heavy rain warning issued for Mumbai", "info"],
    ["🔥 Heat wave alert: Rajasthan temperature at 44°C", "warn"],
    ["✅ Air quality improved in Bengaluru – AQI: 94", "success"],
    ["💧 Water quality update: Kerala rivers at optimal levels", "info"],
    ["🏭 Industrial emission spike in Jharkhand monitored", "warn"],
  ];

  let idx = 0;
  const notify = () => {
    const [msg, type] = msgs[idx % msgs.length];
    showToast(msg, type);
    idx++;
  };

  setTimeout(notify, 3000);
  setInterval(notify, 18000);
}

/* ============================================================
   INIT APPLICATION
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  // Core
  initNavigation();
  initSidebar();
  initTheme();
  initClock();
  initRefresh();
  initDownload();
  initModal();
  initSearch();

  // Dashboard
  initKPIs();
  renderStateTable();
  initStateFilter();

  // Map
  initMap();

  // Cities
  renderCityGrid();
  initCityFilters();

  // Alerts
  initAlerts();

  // Predictions
  initPredictions();

  // Charts
  setTimeout(initCharts, 200);

  // Health
  initHealth();

  // Auto notifications
  initAutoNotifications();

  console.log("%c🌿 EcoSense India v2.1.0 loaded successfully!", "color:#0f7a3f;font-weight:bold;font-size:14px");
});

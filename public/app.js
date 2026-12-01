import { createViewer } from "./bike3d.js";

let bikes = [];
let selected = new Set();
let viewer = null;
let currentBikeId = null;

const picker = document.getElementById("bike-picker");
const tableEl = document.getElementById("compare-table");
const messagesEl = document.getElementById("chat-messages");
const chatForm = document.getElementById("chat-form");
const chatInput = document.getElementById("chat-input");
const chatSend = document.getElementById("chat-send");
const viewerSelect = document.getElementById("viewer-select");
const compressToggle = document.getElementById("compress-toggle");
const viewerSpecs = document.getElementById("viewer-specs");

const chatHistory = [
  {
    role: "assistant",
    content:
      "Bonjour 👋 Je suis votre assistant VTT. Posez vos questions sur les vélos du comparateur : « Lequel est le plus enduro ? », « Compare la Ripmo et la Fuel EX », « Quel est le meilleur rapport poids/prix ? »…",
  },
];

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

function renderMessages() {
  messagesEl.innerHTML = chatHistory
    .map((m) => `<div class="msg ${m.role}">${escapeHtml(m.content)}</div>`)
    .join("");
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

async function sendMessage(text) {
  chatHistory.push({ role: "user", content: text });
  renderMessages();
  chatInput.value = "";
  chatSend.disabled = true;
  const loading = document.createElement("div");
  loading.className = "msg assistant loading";
  loading.textContent = "L'assistant réfléchit…";
  messagesEl.appendChild(loading);
  messagesEl.scrollTop = messagesEl.scrollHeight;

  try {
    const res = await fetch("/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: chatHistory.filter((m) => !m.loading) }),
    });
    const data = await res.json();
    chatHistory.push({ role: "assistant", content: data.content ?? `Erreur : ${data.error ?? "réponse vide"}` });
  } catch (e) {
    chatHistory.push({ role: "assistant", content: "Erreur réseau : impossible de contacter le serveur." });
  }
  loading.remove();
  chatSend.disabled = false;
  renderMessages();
}

chatForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const text = chatInput.value.trim();
  if (text && !chatSend.disabled) sendMessage(text);
});

function renderPicker() {
  picker.innerHTML = "";
  for (const b of bikes) {
    const label = document.createElement("label");
    label.className = "chip" + (selected.has(b.id) ? " selected" : "");
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = selected.has(b.id);
    cb.addEventListener("change", () => {
      if (cb.checked) {
        if (selected.size >= 4) {
          cb.checked = false;
          return;
        }
        selected.add(b.id);
      } else {
        selected.delete(b.id);
      }
      renderPicker();
      renderTable();
    });
    label.appendChild(cb);
    label.appendChild(document.createTextNode(`${b.brand} ${b.model.split(" ")[0]}`));
    picker.appendChild(label);
  }
}

const fmtEur = (n) => n.toLocaleString("fr-FR") + " €";

function renderTable() {
  const chosen = bikes.filter((b) => selected.has(b.id));
  if (chosen.length === 0) {
    tableEl.innerHTML = '<p class="hint">Sélectionnez au moins 2 VTT pour afficher le tableau comparatif.</p>';
    return;
  }
  const g = (b) => b.geometrySizeL;
  const rows = [
    ["Catégorie", (b) => b.category],
    ["Matière", (b) => b.material],
    ["Prix", (b) => fmtEur(b.priceEur)],
    ["Poids", (b) => b.weightKg.toFixed(1) + " kg"],
    ["Débattement AV / AR", (b) => `${b.travel.forkMm} / ${b.travel.rearMm} mm`],
    ["Ratio AV/AR", (b) => (b.travel.forkMm / b.travel.rearMm).toFixed(2)],
    ["Roues", (b) => `${b.wheelSizeIn}"`],
    ["Reach (L)", (b) => g(b).reachMm + " mm"],
    ["Stack (L)", (b) => g(b).stackMm + " mm"],
    ["Angle direction", (b) => g(b).headAngleDeg.toFixed(1) + "°"],
    ["Angle de selle", (b) => g(b).seatAngleDeg.toFixed(1) + "°"],
    ["Empattement", (b) => g(b).wheelbaseMm + " mm"],
    ["Base arrière", (b) => g(b).chainstayMm + " mm"],
    ["BB drop", (b) => g(b).bbDropMm + " mm"],
    ["Fourche", (b) => b.suspension.fork],
    ["Amortisseur", (b) => b.suspension.shock],
    ["Transmission", (b) => b.suspension.drivetrain],
    ["Prix / kg", (b) => fmtEur(Math.round(b.priceEur / b.weightKg))],
  ];
  const head = `<tr><th>Caractéristique</th>${chosen.map((b) => `<th>${b.brand} ${b.model}</th>`).join("")}</tr>`;
  const body = rows
    .map(
      ([label, fn]) =>
        `<tr><th>${label}</th>${chosen.map((b) => `<td>${escapeHtml(String(fn(b)))}</td>`).join("")}</tr>`
    )
    .join("");
  tableEl.innerHTML = `<table><thead>${head}</thead><tbody>${body}</tbody></table>`;
}

function renderViewerSelect() {
  viewerSelect.innerHTML = bikes
    .map((b) => `<option value="${b.id}">${b.brand} ${b.model}</option>`)
    .join("");
}

function showBike(id) {
  const bike = bikes.find((b) => b.id === id);
  if (!bike) return;
  currentBikeId = id;
  const container = document.getElementById("viewer3d");
  container.innerHTML = "";
  viewer = createViewer(container, bike);
  viewer.setCompress(compressToggle.checked);
  viewerSpecs.textContent =
    `${bike.brand} ${bike.model} — taille L : débattements ${bike.travel.forkMm}/${bike.travel.rearMm} mm, ` +
    `direction ${bike.geometrySizeL.headAngleDeg}°, reach ${bike.geometrySizeL.reachMm} mm, ` +
    `empattement ${bike.geometrySizeL.wheelbaseMm} mm, poids ${bike.weightKg.toFixed(1)} kg, ${fmtEur(bike.priceEur)}.`;
}

viewerSelect.addEventListener("change", () => showBike(viewerSelect.value));
compressToggle.addEventListener("change", () => viewer?.setCompress(compressToggle.checked));

async function init() {
  const res = await fetch("/api/bikes");
  bikes = await res.json();
  renderMessages();
  renderPicker();
  renderTable();
  renderViewerSelect();
  showBike(bikes[0].id);
}

init();

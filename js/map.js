// Inicialização do mapa Leaflet centralizado em Piripiri - PI
document.addEventListener("DOMContentLoaded", () => {
  const mapContainer = document.getElementById("map");
  if (!mapContainer || typeof L === "undefined") {
    return;
  }

  const map = L.map("map", {
    center: [PIRIPIRI_CENTER.lat, PIRIPIRI_CENTER.lng],
    zoom: PIRIPIRI_CENTER.zoom,
    scrollWheelZoom: true,
  });

  // Camada base OpenStreetMap
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contribuidores',
  }).addTo(map);

  // Define cor do marcador e badge de acordo com o status da ocorrência
  function getStatusTone(status) {
    const normalized = (status || "").toLowerCase();
    if (normalized === "resolvida") return "green";
    if (normalized === "aberta") return "red";
    return "amber";
  }

  function escapeHtml(text) {
    return String(text ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function createCustomIcon(tone) {
    return L.divIcon({
      className: "custom-marker-wrapper",
      html: `<div class="custom-marker custom-marker--${tone}"></div>`,
      iconSize: [18, 18],
      iconAnchor: [9, 9],
      popupAnchor: [0, -10],
    });
  }

  function buildPopupContent(item, tone) {
    return `
      <div class="popup-card">
        <div class="popup-card-header">
          <span class="badge badge-${tone}">${escapeHtml(item.status)}</span>
          <span class="occurrence-date">${escapeHtml(item.data)}</span>
        </div>
        <h3 class="popup-card-title">${escapeHtml(item.titulo)}</h3>
        <p class="popup-card-meta">
          <strong>${escapeHtml(item.bairro)}</strong> &bull; ${escapeHtml(item.categoria)} &bull; Gravidade: ${escapeHtml(item.gravidade)}
        </p>
        <p class="popup-card-desc">${escapeHtml(item.descricao)}</p>
      </div>
    `;
  }

  // Renderiza os marcadores a partir de js/data.js
  if (Array.isArray(ocorrencias)) {
    ocorrencias.forEach((item) => {
      const tone = getStatusTone(item.status);
      L.marker([item.lat, item.lng], { icon: createCustomIcon(tone) })
        .addTo(map)
        .bindPopup(buildPopupContent(item, tone));
    });
  }
});

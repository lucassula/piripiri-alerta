// Módulo de controle do mapa Leaflet centralizado em Piripiri - PI
(function (global) {
  let mapInstance = null;
  let markersLayer = null;
  let draftMarker = null;
  const markersById = new Map();

  // Define cor do marcador e badge de acordo com o status da ocorrência
  function getStatusTone(status) {
    const normalized = (status || "").toLowerCase();
    if (normalized === "resolvido" || normalized === "resolvida") return "green";
    if (normalized === "pendente" || normalized === "aberta") return "red";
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
    const referenciaHtml = item.referencia
      ? `<p class="popup-card-meta"><strong>Referência:</strong> ${escapeHtml(item.referencia)}</p>`
      : "";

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
        ${referenciaHtml}
        <p class="popup-card-desc">${escapeHtml(item.descricao)}</p>
      </div>
    `;
  }

  function init(initialOccurrences) {
    const mapContainer = document.getElementById("map");
    if (!mapContainer || typeof L === "undefined") {
      return null;
    }

    if (!mapInstance) {
      mapInstance = L.map("map", {
        center: [PIRIPIRI_CENTER.lat, PIRIPIRI_CENTER.lng],
        zoom: PIRIPIRI_CENTER.zoom,
        scrollWheelZoom: true,
      });

      // Camada base Esri World Street Map
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
        {
          attribution:
            "Tiles &copy; Esri &mdash; Source: Esri, DeLorme, NAVTEQ, USGS, Intermap, iPC, NRCAN, Esri Japan, METI, Esri China (Hong Kong), Esri (Thailand), TomTom, 2012",
          maxZoom: 19,
        }
      ).addTo(mapInstance);

      markersLayer = L.layerGroup().addTo(mapInstance);
    }

    if (Array.isArray(initialOccurrences)) {
      renderMarkers(initialOccurrences);
    }

    return mapInstance;
  }

  function renderMarkers(lista) {
    if (!mapInstance || !markersLayer) {
      return;
    }

    markersLayer.clearLayers();
    markersById.clear();

    if (!Array.isArray(lista)) {
      return;
    }

    lista.forEach((item) => {
      const lat = Number(item.lat);
      const lng = Number(item.lng);
      if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
        return;
      }

      const tone = getStatusTone(item.status);
      const marker = L.marker([lat, lng], { icon: createCustomIcon(tone) })
        .addTo(markersLayer)
        .bindPopup(buildPopupContent(item, tone));

      if (item.id !== undefined && item.id !== null) {
        markersById.set(String(item.id), marker);
      }
    });
  }

  function focusOccurrence(id) {
    if (!mapInstance) {
      return;
    }

    const marker = markersById.get(String(id));
    if (!marker) {
      return;
    }

    mapInstance.setView(marker.getLatLng(), Math.max(mapInstance.getZoom(), 15), {
      animate: true,
    });
    marker.openPopup();
  }

  function setDraftMarker(lat, lng) {
    if (!mapInstance) {
      return;
    }

    if (draftMarker) {
      draftMarker.setLatLng([lat, lng]);
    } else {
      draftMarker = L.circleMarker([lat, lng], {
        radius: 9,
        color: "#0f4c81",
        weight: 2.5,
        dashArray: "4 3",
        fillColor: "#0284c7",
        fillOpacity: 0.35,
      })
        .addTo(mapInstance)
        .bindTooltip("Local selecionado para cadastro", {
          direction: "top",
          offset: [0, -8],
        });
    }
  }

  function clearDraftMarker() {
    if (mapInstance && draftMarker) {
      mapInstance.removeLayer(draftMarker);
      draftMarker = null;
    }
  }

  function onMapClick(callback) {
    if (!mapInstance || typeof callback !== "function") {
      return;
    }

    mapInstance.on("click", (event) => {
      const { lat, lng } = event.latlng;
      setDraftMarker(lat, lng);
      callback({ lat, lng });
    });
  }

  global.PiripiriMap = {
    init,
    renderMarkers,
    focusOccurrence,
    setDraftMarker,
    clearDraftMarker,
    onMapClick,
    getStatusTone,
    escapeHtml,
  };
})(window);

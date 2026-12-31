// Lógica de cadastro, persistência em localStorage e integração com mapa e lista lateral
document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "piripiri_alerta_ocorrencias";

  const form = document.querySelector("#secao-cadastro .occurrence-form");
  const listaContainer = document.getElementById("lista-ocorrencias");
  const countPill = document.querySelector(".sidebar-panel .count-pill");
  const kpiCards = document.querySelectorAll(".kpi-card");

  const tituloInput = document.getElementById("titulo");
  const categoriaSelect = document.getElementById("categoria");
  const bairroSelect = document.getElementById("bairro");
  const gravidadeSelect = document.getElementById("gravidade");
  const referenciaInput = document.getElementById("referencia");
  const latitudeInput = document.getElementById("latitude");
  const longitudeInput = document.getElementById("longitude");
  const descricaoInput = document.getElementById("descricao");

  const fallbackCenter =
    typeof PIRIPIRI_CENTER !== "undefined"
      ? PIRIPIRI_CENTER
      : { lat: -4.2733, lng: -41.7769, zoom: 14 };

  const escapeHtml =
    window.PiripiriMap && window.PiripiriMap.escapeHtml
      ? window.PiripiriMap.escapeHtml
      : (text) =>
          String(text ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");

  const getStatusTone =
    window.PiripiriMap && window.PiripiriMap.getStatusTone
      ? window.PiripiriMap.getStatusTone
      : (status) => {
          const normalized = (status || "").toLowerCase();
          if (normalized === "resolvida") return "green";
          if (normalized === "aberta") return "red";
          return "amber";
        };

  function getInitialOccurrences() {
    if (typeof ocorrencias !== "undefined" && Array.isArray(ocorrencias)) {
      return ocorrencias.map((item) => ({ ...item }));
    }
    return [];
  }

  function loadOccurrences() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      }
    } catch (error) {
      console.warn("Não foi possível ler o localStorage:", error);
    }

    const initial = getInitialOccurrences();
    saveOccurrences(initial);
    return initial;
  }

  function saveOccurrences(lista) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
    } catch (error) {
      console.warn("Não foi possível salvar no localStorage:", error);
    }
  }

  function formatCurrentDate() {
    return new Date().toLocaleDateString("pt-BR");
  }

  function parseCoordinate(rawValue) {
    const trimmed = String(rawValue ?? "").trim();
    if (!trimmed) {
      return null;
    }
    const normalized = trimmed.replace(",", ".");
    const parsed = Number(normalized);
    return Number.isFinite(parsed) ? parsed : NaN;
  }

  function createFeedbackElement() {
    if (!form) {
      return null;
    }

    const feedback = document.createElement("p");
    feedback.setAttribute("role", "status");
    feedback.setAttribute("aria-live", "polite");
    feedback.style.margin = "1rem 0 0";
    feedback.style.padding = "0.7rem 0.9rem";
    feedback.style.borderRadius = "8px";
    feedback.style.fontSize = "0.85rem";
    feedback.style.fontWeight = "500";
    feedback.style.display = "none";

    const actions = form.querySelector(".form-actions");
    if (actions) {
      form.insertBefore(feedback, actions);
    } else {
      form.appendChild(feedback);
    }

    return feedback;
  }

  const feedbackEl = createFeedbackElement();

  function showFeedback(message, type) {
    if (!feedbackEl) {
      return;
    }

    if (!message) {
      feedbackEl.style.display = "none";
      feedbackEl.textContent = "";
      return;
    }

    const stylesByType = {
      success: { bg: "#dcfce7", color: "#166534", border: "1px solid #86efac" },
      error: { bg: "#fee2e2", color: "#991b1b", border: "1px solid #fca5a5" },
      info: { bg: "#e0f2fe", color: "#075985", border: "1px solid #7dd3fc" },
    };

    const chosen = stylesByType[type] || stylesByType.info;
    feedbackEl.style.display = "block";
    feedbackEl.style.backgroundColor = chosen.bg;
    feedbackEl.style.color = chosen.color;
    feedbackEl.style.border = chosen.border;
    feedbackEl.textContent = message;
  }

  function updateIndicators(lista) {
    const total = lista.length;
    const abertas = lista.filter(
      (item) => (item.status || "").toLowerCase() === "aberta"
    ).length;
    const resolvidas = lista.filter(
      (item) => (item.status || "").toLowerCase() === "resolvida"
    ).length;
    const emAndamento = total - abertas - resolvidas;
    const bairrosUnicos = new Set(
      lista.map((item) => item.bairro).filter(Boolean)
    ).size;

    if (kpiCards.length >= 4) {
      const values = [total, abertas, emAndamento, resolvidas];
      values.forEach((val, idx) => {
        const valueEl = kpiCards[idx].querySelector(".kpi-value");
        if (valueEl) {
          valueEl.textContent = String(val);
        }
      });

      const totalMeta = kpiCards[0].querySelector(".kpi-meta");
      if (totalMeta) {
        totalMeta.textContent = `Registradas em ${bairrosUnicos} ${
          bairrosUnicos === 1 ? "bairro" : "bairros"
        }`;
      }
    }

    if (countPill) {
      countPill.textContent = `${total} ${total === 1 ? "item" : "itens"}`;
    }
  }

  function renderSidebarList(lista) {
    if (!listaContainer) {
      return;
    }

    listaContainer.innerHTML = "";

    lista.forEach((item) => {
      const tone = getStatusTone(item.status);
      const card = document.createElement("article");
      card.className = "occurrence-card";
      card.style.cursor = "pointer";
      card.title = "Clique para localizar esta ocorrência no mapa";

      const referenciaPart = item.referencia
        ? ` &bull; ${escapeHtml(item.referencia)}`
        : "";

      card.innerHTML = `
        <div class="occurrence-top">
          <span class="badge badge-${tone}">${escapeHtml(item.status)}</span>
          <span class="occurrence-date">${escapeHtml(item.data)}</span>
        </div>
        <h3 class="occurrence-title">${escapeHtml(item.titulo)}</h3>
        <p class="occurrence-meta">${escapeHtml(item.bairro)} &bull; ${escapeHtml(item.categoria)}${referenciaPart}</p>
      `;

      card.addEventListener("click", () => {
        if (window.PiripiriMap) {
          window.PiripiriMap.focusOccurrence(item.id);
        }
      });

      listaContainer.appendChild(card);
    });
  }

  function syncUI(lista) {
    if (window.PiripiriMap) {
      window.PiripiriMap.renderMarkers(lista);
    }
    renderSidebarList(lista);
    updateIndicators(lista);
  }

  // Carrega ocorrências (localStorage ou dados iniciais de js/data.js)
  let listaOcorrencias = loadOccurrences();

  // Inicializa o mapa e renderiza a interface completa
  if (window.PiripiriMap) {
    window.PiripiriMap.init(listaOcorrencias);

    // Captura latitude/longitude ao clicar no mapa
    window.PiripiriMap.onMapClick(({ lat, lng }) => {
      if (latitudeInput) latitudeInput.value = lat.toFixed(6);
      if (longitudeInput) longitudeInput.value = lng.toFixed(6);
      showFeedback(
        `Coordenadas capturadas do mapa: ${lat.toFixed(6)}, ${lng.toFixed(6)}. Preencha os dados e clique em Cadastrar Ocorrência.`,
        "info"
      );
    });
  }

  renderSidebarList(listaOcorrencias);
  updateIndicators(listaOcorrencias);

  // Ativa o formulário de cadastro sem exigir alterações estruturais no HTML
  if (form) {
    const formSubtitle = document.querySelector("#secao-cadastro .panel-subtitle");
    if (formSubtitle) {
      formSubtitle.textContent =
        "Clique no mapa para capturar latitude/longitude ou deixe os campos em branco para usar as coordenadas padrão de Piripiri - PI.";
    }

    const formTag = document.querySelector("#secao-cadastro .tag-outline");
    if (formTag) {
      formTag.textContent = "Cadastro Ativo";
    }

    const submitButton = form.querySelector(".form-actions .btn-primary");
    if (submitButton) {
      submitButton.type = "submit";
      submitButton.removeAttribute("title");
    }

    form.addEventListener("reset", () => {
      if (window.PiripiriMap) {
        window.PiripiriMap.clearDraftMarker();
      }
      showFeedback("", "info");
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const titulo = (tituloInput?.value || "").trim();
      const categoria = (categoriaSelect?.value || "").trim();
      const bairro = (bairroSelect?.value || "").trim();
      const gravidade = (gravidadeSelect?.value || "").trim() || "Média";
      const referencia = (referenciaInput?.value || "").trim();
      const descricao = (descricaoInput?.value || "").trim();

      if (!titulo) {
        showFeedback("Informe o título da ocorrência.", "error");
        tituloInput?.focus();
        return;
      }

      if (!categoria) {
        showFeedback("Selecione a categoria da ocorrência.", "error");
        categoriaSelect?.focus();
        return;
      }

      if (!bairro) {
        showFeedback("Selecione o bairro em Piripiri - PI.", "error");
        bairroSelect?.focus();
        return;
      }

      if (!descricao) {
        showFeedback("Descreva brevemente o problema observado.", "error");
        descricaoInput?.focus();
        return;
      }

      const parsedLat = parseCoordinate(latitudeInput?.value);
      const parsedLng = parseCoordinate(longitudeInput?.value);

      let lat = fallbackCenter.lat;
      let lng = fallbackCenter.lng;
      let usedDefaultCoords = true;

      if (parsedLat !== null || parsedLng !== null) {
        if (
          parsedLat === null ||
          parsedLng === null ||
          Number.isNaN(parsedLat) ||
          Number.isNaN(parsedLng) ||
          parsedLat < -90 ||
          parsedLat > 90 ||
          parsedLng < -180 ||
          parsedLng > 180
        ) {
          showFeedback(
            "Coordenadas inválidas. Clique no mapa para capturar ou deixe ambos os campos vazios para usar o padrão de Piripiri - PI.",
            "error"
          );
          latitudeInput?.focus();
          return;
        }
        lat = Number(parsedLat.toFixed(6));
        lng = Number(parsedLng.toFixed(6));
        usedDefaultCoords = false;
      }

      const novaOcorrencia = {
        id: Date.now(),
        titulo,
        categoria,
        bairro,
        referencia,
        descricao,
        status: "Aberta",
        gravidade,
        data: formatCurrentDate(),
        lat,
        lng,
      };

      listaOcorrencias = [novaOcorrencia, ...listaOcorrencias];
      saveOccurrences(listaOcorrencias);

      if (window.PiripiriMap) {
        window.PiripiriMap.clearDraftMarker();
      }

      syncUI(listaOcorrencias);

      if (window.PiripiriMap) {
        window.PiripiriMap.focusOccurrence(novaOcorrencia.id);
      }

      form.reset();

      const coordMsg = usedDefaultCoords
        ? ` usando as coordenadas padrão de Piripiri - PI (${lat}, ${lng})`
        : ` nas coordenadas (${lat}, ${lng})`;

      showFeedback(
        `Ocorrência "${novaOcorrencia.titulo}" cadastrada com sucesso${coordMsg} e salva no navegador!`,
        "success"
      );
    });
  }
});

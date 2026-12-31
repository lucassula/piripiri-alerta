// Lógica operacional do Piripiri Alerta: cadastro, filtros, gestão de status, exclusão, indicadores e localStorage
document.addEventListener("DOMContentLoaded", () => {
  const STORAGE_KEY = "piripiri_alerta_ocorrencias";
  const VALID_CATEGORIES = [
    "Buraco",
    "Iluminação",
    "Lixo",
    "Acessibilidade",
    "Dengue",
  ];
  const VALID_STATUSES = ["Pendente", "Em Análise", "Resolvido"];

  // Elementos do DOM
  const form = document.querySelector("#secao-cadastro .occurrence-form");
  const feedbackEl = document.getElementById("form-feedback");
  const listaContainer = document.getElementById("lista-ocorrencias");
  const countPill = document.getElementById("contador-lista");

  const kpiTotal = document.getElementById("kpi-total");
  const kpiTotalMeta = document.getElementById("kpi-total-meta");
  const kpiPendentes = document.getElementById("kpi-pendentes");
  const kpiAnalise = document.getElementById("kpi-analise");
  const kpiResolvidas = document.getElementById("kpi-resolvidas");

  const filtroCategoriaSelect = document.getElementById("filtro-categoria");
  const filtroStatusSelect = document.getElementById("filtro-status");
  const btnLimparFiltros = document.getElementById("btn-limpar-filtros");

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
          if (normalized === "resolvido" || normalized === "resolvida") return "green";
          if (normalized === "pendente" || normalized === "aberta") return "red";
          return "amber";
        };

  // Normaliza categorias e status legados salvos anteriormente no localStorage
  function normalizeCategory(categoria) {
    if (VALID_CATEGORIES.includes(categoria)) {
      return categoria;
    }
    const lower = String(categoria || "").toLowerCase();
    if (lower.includes("infra") || lower.includes("buraco")) return "Buraco";
    if (lower.includes("ilumina")) return "Iluminação";
    if (lower.includes("limpeza") || lower.includes("lixo")) return "Lixo";
    if (lower.includes("saneamento") || lower.includes("dengue")) return "Dengue";
    if (
      lower.includes("trânsito") ||
      lower.includes("transito") ||
      lower.includes("ambiente") ||
      lower.includes("acessib")
    ) {
      return "Acessibilidade";
    }
    return "Buraco";
  }

  function normalizeStatus(status) {
    if (VALID_STATUSES.includes(status)) {
      return status;
    }
    const lower = String(status || "").toLowerCase();
    if (lower === "resolvida" || lower === "resolvido") return "Resolvido";
    if (lower === "aberta" || lower === "pendente") return "Pendente";
    return "Em Análise";
  }

  function normalizeRecord(item) {
    return {
      ...item,
      categoria: normalizeCategory(item.categoria),
      status: normalizeStatus(item.status),
    };
  }

  function getInitialOccurrences() {
    if (typeof ocorrencias !== "undefined" && Array.isArray(ocorrencias)) {
      return ocorrencias.map(normalizeRecord);
    }
    return [];
  }

  function saveOccurrences(lista) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lista));
    } catch (error) {
      console.warn("Não foi possível salvar no localStorage:", error);
    }
  }

  function loadOccurrences() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved !== null) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const normalized = parsed.map(normalizeRecord);
          saveOccurrences(normalized);
          return normalized;
        }
      }
    } catch (error) {
      console.warn("Não foi possível ler o localStorage:", error);
    }

    const initial = getInitialOccurrences();
    saveOccurrences(initial);
    return initial;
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

  function showFeedback(message, type) {
    if (!feedbackEl) {
      return;
    }

    if (!message) {
      feedbackEl.hidden = true;
      feedbackEl.textContent = "";
      feedbackEl.className = "form-feedback";
      return;
    }

    const validTypes = ["success", "error", "info"];
    const tone = validTypes.includes(type) ? type : "info";
    feedbackEl.hidden = false;
    feedbackEl.className = `form-feedback form-feedback--${tone}`;
    feedbackEl.textContent = message;
  }

  // Estado da aplicação
  let listaOcorrencias = loadOccurrences();
  let filtroCategoria = "Todas";
  let filtroStatus = "Todos";

  function getFilteredOccurrences() {
    return listaOcorrencias.filter((item) => {
      const matchCategoria =
        filtroCategoria === "Todas" || item.categoria === filtroCategoria;
      const matchStatus =
        filtroStatus === "Todos" || item.status === filtroStatus;
      return matchCategoria && matchStatus;
    });
  }

  function updateIndicators(lista) {
    const total = lista.length;
    const pendentes = lista.filter((item) => item.status === "Pendente").length;
    const emAnalise = lista.filter((item) => item.status === "Em Análise").length;
    const resolvidas = lista.filter((item) => item.status === "Resolvido").length;
    const bairrosUnicos = new Set(
      lista.map((item) => item.bairro).filter(Boolean)
    ).size;

    if (kpiTotal) kpiTotal.textContent = String(total);
    if (kpiPendentes) kpiPendentes.textContent = String(pendentes);
    if (kpiAnalise) kpiAnalise.textContent = String(emAnalise);
    if (kpiResolvidas) kpiResolvidas.textContent = String(resolvidas);

    if (kpiTotalMeta) {
      kpiTotalMeta.textContent =
        bairrosUnicos > 0
          ? `Registradas em ${bairrosUnicos} ${
              bairrosUnicos === 1 ? "bairro" : "bairros"
            }`
          : "Nenhuma ocorrência registrada";
    }
  }

  function updateStatus(id, novoStatus) {
    if (!VALID_STATUSES.includes(novoStatus)) {
      return;
    }

    let updated = false;
    listaOcorrencias = listaOcorrencias.map((item) => {
      if (String(item.id) === String(id)) {
        updated = true;
        return { ...item, status: novoStatus };
      }
      return item;
    });

    if (!updated) {
      return;
    }

    saveOccurrences(listaOcorrencias);
    syncUI();
  }

  function deleteOccurrence(id) {
    const anterior = listaOcorrencias.length;
    listaOcorrencias = listaOcorrencias.filter(
      (item) => String(item.id) !== String(id)
    );

    if (listaOcorrencias.length === anterior) {
      return;
    }

    saveOccurrences(listaOcorrencias);
    syncUI();
  }

  function renderSidebarList(filtradas, totalGeral) {
    if (!listaContainer) {
      return;
    }

    if (countPill) {
      const isFiltered = filtroCategoria !== "Todas" || filtroStatus !== "Todos";
      if (isFiltered) {
        countPill.textContent = `${filtradas.length} de ${totalGeral}`;
      } else {
        countPill.textContent = `${totalGeral} ${
          totalGeral === 1 ? "item" : "itens"
        }`;
      }
    }

    listaContainer.innerHTML = "";

    if (filtradas.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.innerHTML =
        totalGeral === 0
          ? `<p class="empty-state-title">Nenhuma ocorrência cadastrada</p>
             <p class="empty-state-desc">Use o formulário abaixo para registrar uma nova ocorrência em Piripiri - PI.</p>`
          : `<p class="empty-state-title">Nenhuma ocorrência encontrada</p>
             <p class="empty-state-desc">Tente ajustar ou limpar os filtros de categoria e status.</p>`;
      listaContainer.appendChild(empty);
      return;
    }

    filtradas.forEach((item) => {
      const tone = getStatusTone(item.status);
      const card = document.createElement("article");
      card.className = "occurrence-card";
      card.style.cursor = "pointer";
      card.title = "Clique para localizar esta ocorrência no mapa";

      const referenciaPart = item.referencia
        ? ` &bull; ${escapeHtml(item.referencia)}`
        : "";

      const statusButtonsHtml = VALID_STATUSES.map((statusOption) => {
        const optionTone = getStatusTone(statusOption);
        const isActive = item.status === statusOption;
        return `
          <button
            type="button"
            class="btn-card btn-status-${optionTone}${isActive ? " is-active" : ""}"
            data-action="status"
            data-status="${escapeHtml(statusOption)}"
            aria-pressed="${isActive ? "true" : "false"}"
            title="Definir status como ${escapeHtml(statusOption)}"
          >
            ${escapeHtml(statusOption)}
          </button>
        `;
      }).join("");

      card.innerHTML = `
        <div class="occurrence-top">
          <span class="badge badge-${tone}">${escapeHtml(item.status)}</span>
          <span class="occurrence-date">${escapeHtml(item.data)}</span>
        </div>
        <h3 class="occurrence-title">${escapeHtml(item.titulo)}</h3>
        <p class="occurrence-meta">${escapeHtml(item.bairro)} &bull; ${escapeHtml(item.categoria)}${referenciaPart}</p>
        <div class="occurrence-actions">
          <div class="status-actions" role="group" aria-label="Alterar status da ocorrência">
            ${statusButtonsHtml}
          </div>
          <button
            type="button"
            class="btn-card btn-delete"
            data-action="delete"
            title="Excluir ocorrência"
          >
            Excluir
          </button>
        </div>
      `;

      // Clique no card localiza a ocorrência no mapa (ignora cliques nos botões)
      card.addEventListener("click", (event) => {
        const button = event.target.closest("button[data-action]");
        if (button) {
          event.stopPropagation();
          const action = button.dataset.action;
          if (action === "status") {
            updateStatus(item.id, button.dataset.status);
          } else if (action === "delete") {
            deleteOccurrence(item.id);
          }
          return;
        }

        if (window.PiripiriMap) {
          window.PiripiriMap.focusOccurrence(item.id);
        }
      });

      listaContainer.appendChild(card);
    });
  }

  function syncUI() {
    const filtradas = getFilteredOccurrences();

    if (window.PiripiriMap) {
      window.PiripiriMap.renderMarkers(filtradas);
    }

    renderSidebarList(filtradas, listaOcorrencias.length);
    updateIndicators(listaOcorrencias);
  }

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

  syncUI();

  // Eventos dos filtros
  if (filtroCategoriaSelect) {
    filtroCategoriaSelect.addEventListener("change", () => {
      filtroCategoria = filtroCategoriaSelect.value;
      syncUI();
    });
  }

  if (filtroStatusSelect) {
    filtroStatusSelect.addEventListener("change", () => {
      filtroStatus = filtroStatusSelect.value;
      syncUI();
    });
  }

  if (btnLimparFiltros) {
    btnLimparFiltros.addEventListener("click", () => {
      filtroCategoria = "Todas";
      filtroStatus = "Todos";
      if (filtroCategoriaSelect) filtroCategoriaSelect.value = "Todas";
      if (filtroStatusSelect) filtroStatusSelect.value = "Todos";
      syncUI();
    });
  }

  // Eventos do formulário de cadastro
  if (form) {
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
        status: "Pendente",
        gravidade,
        data: formatCurrentDate(),
        lat,
        lng,
      };

      listaOcorrencias = [novaOcorrencia, ...listaOcorrencias];
      saveOccurrences(listaOcorrencias);

      // Se um filtro ativo ocultar o registro recém-criado, limpa os filtros para exibi-lo imediatamente
      if (
        (filtroCategoria !== "Todas" && filtroCategoria !== novaOcorrencia.categoria) ||
        (filtroStatus !== "Todos" && filtroStatus !== novaOcorrencia.status)
      ) {
        filtroCategoria = "Todas";
        filtroStatus = "Todos";
        if (filtroCategoriaSelect) filtroCategoriaSelect.value = "Todas";
        if (filtroStatusSelect) filtroStatusSelect.value = "Todos";
      }

      if (window.PiripiriMap) {
        window.PiripiriMap.clearDraftMarker();
      }

      syncUI();

      if (window.PiripiriMap) {
        window.PiripiriMap.focusOccurrence(novaOcorrencia.id);
      }

      form.reset();

      const coordMsg = usedDefaultCoords
        ? ` usando as coordenadas padrão de Piripiri - PI (${lat}, ${lng})`
        : ` nas coordenadas (${lat}, ${lng})`;

      showFeedback(
        `Ocorrência "${novaOcorrencia.titulo}" cadastrada como Pendente${coordMsg} e salva no navegador!`,
        "success"
      );
    });
  }
});

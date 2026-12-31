// Coordenadas centrais de Piripiri - PI
const PIRIPIRI_CENTER = {
  lat: -4.2733,
  lng: -41.7769,
  zoom: 14,
};

// 6 ocorrências fictícias em bairros reais de Piripiri - PI (sem dados pessoais reais)
const ocorrencias = [
  {
    id: 1,
    titulo: "Buraco no asfalto em cruzamento movimentado",
    categoria: "Infraestrutura",
    bairro: "Centro",
    referencia: "Próximo à praça central",
    descricao:
      "Desgaste acentuado no pavimento dificultando a passagem de veículos e ciclistas em horário de pico.",
    status: "Em análise",
    gravidade: "Alta",
    data: "12/05/2026",
    lat: -4.2733,
    lng: -41.7769,
  },
  {
    id: 2,
    titulo: "Luminária apagada em trecho residencial",
    categoria: "Iluminação Pública",
    bairro: "Floresta",
    referencia: "Via de acesso próxima à área de convivência",
    descricao:
      "Dois postes consecutivos permanecem apagados durante o período noturno, reduzindo a visibilidade da rua.",
    status: "Aberta",
    gravidade: "Média",
    data: "11/05/2026",
    lat: -4.2682,
    lng: -41.7824,
  },
  {
    id: 3,
    titulo: "Vazamento de água na rede pública",
    categoria: "Saneamento",
    bairro: "Paciência",
    referencia: "Trecho próximo à quadra comunitária",
    descricao:
      "Água escorrendo continuamente pela sarjeta devido a possível rompimento em tubulação secundária.",
    status: "Em andamento",
    gravidade: "Alta",
    data: "10/05/2026",
    lat: -4.2808,
    lng: -41.7704,
  },
  {
    id: 4,
    titulo: "Acúmulo irregular de entulho em esquina",
    categoria: "Limpeza Urbana",
    bairro: "Prado",
    referencia: "Terreno de esquina na via principal do bairro",
    descricao:
      "Descarte de restos de construção e podas ocupando parte da calçada e dificultando a passagem de pedestres.",
    status: "Aberta",
    gravidade: "Média",
    data: "09/05/2026",
    lat: -4.2694,
    lng: -41.7688,
  },
  {
    id: 5,
    titulo: "Faixa de pedestres desgastada próxima à escola",
    categoria: "Trânsito",
    bairro: "Caixa D'Água",
    referencia: "Em frente à unidade escolar municipal",
    descricao:
      "Sinalização horizontal revitalizada após solicitação da comunidade para reforçar a segurança na travessia.",
    status: "Resolvida",
    gravidade: "Baixa",
    data: "08/05/2026",
    lat: -4.2776,
    lng: -41.7835,
  },
  {
    id: 6,
    titulo: "Galho de árvore obstruindo passagem na calçada",
    categoria: "Meio Ambiente",
    bairro: "São João",
    referencia: "Calçada lateral próxima ao posto de atendimento",
    descricao:
      "Galhos baixos avançando sobre o passeio público após chuva forte, necessitando poda preventiva.",
    status: "Em análise",
    gravidade: "Média",
    data: "07/05/2026",
    lat: -4.2836,
    lng: -41.7791,
  },
];

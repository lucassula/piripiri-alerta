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
    categoria: "Buraco",
    bairro: "Centro",
    referencia: "Próximo à praça central",
    descricao:
      "Desgaste acentuado no pavimento dificultando a passagem de veículos e ciclistas em horário de pico.",
    status: "Em Análise",
    gravidade: "Alta",
    data: "12/05/2026",
    lat: -4.2733,
    lng: -41.7769,
  },
  {
    id: 2,
    titulo: "Luminária apagada em trecho residencial",
    categoria: "Iluminação",
    bairro: "Floresta",
    referencia: "Via de acesso próxima à área de convivência",
    descricao:
      "Dois postes consecutivos permanecem apagados durante o período noturno, reduzindo a visibilidade da rua.",
    status: "Pendente",
    gravidade: "Média",
    data: "11/05/2026",
    lat: -4.2682,
    lng: -41.7824,
  },
  {
    id: 3,
    titulo: "Possível foco de água parada em terreno aberto",
    categoria: "Dengue",
    bairro: "Paciência",
    referencia: "Trecho próximo à quadra comunitária",
    descricao:
      "Recipientes expostos acumulando água da chuva em terreno sem manutenção, exigindo vistoria preventiva.",
    status: "Em Análise",
    gravidade: "Alta",
    data: "10/05/2026",
    lat: -4.2808,
    lng: -41.7704,
  },
  {
    id: 4,
    titulo: "Acúmulo irregular de lixo e entulho em esquina",
    categoria: "Lixo",
    bairro: "Prado",
    referencia: "Terreno de esquina na via principal do bairro",
    descricao:
      "Descarte de resíduos sólidos e podas ocupando parte da calçada e dificultando a passagem de pedestres.",
    status: "Pendente",
    gravidade: "Média",
    data: "09/05/2026",
    lat: -4.2694,
    lng: -41.7688,
  },
  {
    id: 5,
    titulo: "Rampa de acessibilidade revitalizada próxima à escola",
    categoria: "Acessibilidade",
    bairro: "Caixa D'Água",
    referencia: "Em frente à unidade escolar municipal",
    descricao:
      "Rebaixamento de meio-fio e piso tátil ajustados após solicitação da comunidade para garantir travessia segura.",
    status: "Resolvido",
    gravidade: "Baixa",
    data: "08/05/2026",
    lat: -4.2776,
    lng: -41.7835,
  },
  {
    id: 6,
    titulo: "Afundamento no calçamento dificultando passagem",
    categoria: "Buraco",
    bairro: "São João",
    referencia: "Via lateral próxima ao posto de atendimento",
    descricao:
      "Bloquetes soltos formando depressão na pista após chuva forte, oferecendo risco a motociclistas e pedestres.",
    status: "Pendente",
    gravidade: "Média",
    data: "07/05/2026",
    lat: -4.2836,
    lng: -41.7791,
  },
];

"use strict";

(() => {
  // ===========================================================================
  // Configuração
  // ===========================================================================
  const CHAVE_ARMAZENAMENTO = "dojoJava.v1";
  const NOME_ALUNO = "Mike"; // o mestre fala com você pelo nome
  const lotes = window.LOTES;
  const aulas = window.AULAS || {};

  const PONTOS_BASE = { output: 40, choice: 30, fill: 40, bug: 50, parsons: 60 };
  const PONTOS_DEVER = 50;
  const PONTOS_EXAME = 200;
  const PONTOS_REVISAO = 15;
  const PONTOS_OPEN_MAT = 10;
  const PENALIDADE_DICA = 0.15;
  const SEGUNDOS_REFLEXO = 20;
  const TENTATIVAS_PARA_REVELAR = 3;
  const QUESTOES_EXAME = 6;
  const ACERTOS_PARA_APROVAR = 5;
  const DURACAO_OPEN_MAT = 90;
  const INTERVALOS_REVISAO = [1, 3, 7, 14]; // dias até cada nova revisão

  const ROTULO_TIPO = {
    output: "Leia o código e preveja a saída",
    choice: "Escolha a resposta",
    fill: "Complete o código",
    bug: "Encontre o erro",
    parsons: "Monte o código",
  };
  const ROTULOS_DICA = ["Fundamento", "Como pensar", "Empurrão"];

  const FRASES_SEM_ERRO = [`Oss, ${NOME_ALUNO}. Fundamento limpo.`, `Isso é técnica, ${NOME_ALUNO}, não sorte.`, "Base firme. Gostei de ver.", `Sem hesitar, ${NOME_ALUNO}. É isso.`, "Assim que se treina, meu amigo."];
  const FRASES_INSISTENCIA = [`Ajustou e finalizou, ${NOME_ALUNO}.`, "Errar no treino evita errar no rola.", `Persistiu, ${NOME_ALUNO}. É assim que se pega faixa.`, "Resolvido. Agora repita até virar reflexo."];

  // As faixas agrupam as técnicas em sequência. Os geradores alimentam exame e open mat.
  const FAIXAS = [
    { id: "branca", nome: "Faixa branca", cor: "#f6f5f1", tinta: "#17171a", lotes: [1, 2, 3, 4], geradores: ["operadores", "condicional", "forSoma", "whileDigitos", "whileMultiplica"] },
    { id: "azul", nome: "Faixa azul", cor: "#1f4fa3", tinta: "#ffffff", lotes: [5, 6, 7, 8], geradores: ["arrayPares", "arrayMenor", "charAt", "rotacao", "metodos", "aninhado"] },
    { id: "roxa", nome: "Faixa roxa", cor: "#5b2a86", tinta: "#ffffff", lotes: [9, 10, 11, 12], geradores: ["recursao", "bolha", "switchCascata", "doWhile", "continueBreak"] },
    { id: "marrom", nome: "Faixa marrom", cor: "#6b3f22", tinta: "#ffffff", lotes: [13, 14, 15, 16], geradores: ["ternario", "incremento", "rotacao", "lista", "mapa"] },
    { id: "preta", nome: "Faixa preta", cor: "#141416", tinta: "#ffffff", lotes: [17, 18, 19, 20], geradores: ["objeto", "excecao", "diagonal", "doisPonteiros", "recursao", "mapa"] },
  ];

  const CONQUISTAS = [
    { id: "primeiroTreino", selo: "1", nome: "Primeiro treino", descricao: "Resolva seu primeiro drill.", checar: (e) => Object.keys(e.feitas).length >= 1 },
    { id: "ritmo", selo: "5×", nome: "Ritmo de treino", descricao: "5 drills seguidos sem errar.", checar: (e) => e.melhorSequencia >= 5 },
    { id: "cardio", selo: "12×", nome: "Cardio de campeonato", descricao: "12 drills seguidos sem errar.", checar: (e) => e.melhorSequencia >= 12 },
    { id: "reflexo", selo: "20s", nome: "Reflexo", descricao: `Acerte sem dica em menos de ${SEGUNDOS_REFLEXO} s.`, checar: (e) => e.reflexos >= 1 },
    { id: "olhoDeArbitro", selo: "bug", nome: "Olho de árbitro", descricao: "Encontre 6 erros em código.", checar: (e) => e.bugsAchados >= 6 },
    { id: "montador", selo: "{ }", nome: "Montador", descricao: "Monte 5 códigos linha a linha.", checar: (e) => e.codigosMontados >= 5 },
    { id: "tecnicaLimpa", selo: "100", nome: "Técnica limpa", descricao: "Domine uma técnica sem erros e sem dicas.", checar: (e) => e.tecnicasLimpas >= 1 },
    { id: "deverDeCasa", selo: "IDE", nome: "Dever de casa", descricao: "Faça 3 deveres de casa no seu IDE.", checar: (e) => Object.keys(e.deveres).length >= 3 },
    { id: "assiduidade", selo: "3d", nome: "Assiduidade", descricao: "Treine 3 dias seguidos.", checar: (e) => e.diasSeguidos >= 3 },
    { id: "memoriaMuscular", selo: "10", nome: "Memória muscular", descricao: "Conclua 10 revisões de técnica.", checar: (e) => e.revisoesFeitas >= 10 },
    { id: "primeiraGraduacao", selo: "A", nome: "Primeira graduação", descricao: "Passe no exame da faixa branca.", checar: (e) => e.faixasAprovadas.includes("branca") },
    { id: "ratoDeTatame", selo: "90s", nome: "Rato de tatame", descricao: "Faça 10 acertos numa rodada de open mat.", checar: (e) => e.recordeOpenMat >= 10 },
    { id: "faixaPreta", selo: "P", nome: "Faixa preta", descricao: "Passe no exame da faixa preta.", checar: (e) => e.faixasAprovadas.includes("preta") },
  ];

  // Índice das técnicas e trilha de aprendizagem anexada a cada drill.
  const indiceLotes = new Map();
  FAIXAS.forEach((faixa) =>
    faixa.lotes.forEach((loteId, posicao) => {
      const lote = lotes.find((l) => l.id === loteId);
      const aula = aulas[loteId];
      if (aula) lote.titulo = aula.titulo;
      lote.etapas.forEach((etapa, indice) => {
        const trilha = (window.TRILHA || {})[`${loteId}-${indice}`] || {};
        etapa.dicas = trilha.dicas || [];
        etapa.porqueNao = trilha.porqueNao || {};
        etapa.errosComuns = trilha.errosComuns || {};
      });
      indiceLotes.set(loteId, { lote, faixa, posicao, aula });
    })
  );

  // ===========================================================================
  // Estado persistido
  // ===========================================================================
  function criarEstadoPadrao() {
    return {
      pontos: 0,
      feitas: {},
      deveres: {},
      conquistas: [],
      sequencia: 0,
      melhorSequencia: 0,
      diasSeguidos: 0,
      ultimoDia: null,
      somLigado: true,
      bugsAchados: 0,
      codigosMontados: 0,
      reflexos: 0,
      tecnicasLimpas: 0,
      recordeOpenMat: 0,
      aulasVistas: {},
      faixasAprovadas: [],
      revisao: {},
      revisoesFeitas: 0,
    };
  }

  function carregarEstado() {
    try {
      return { ...criarEstadoPadrao(), ...(JSON.parse(localStorage.getItem(CHAVE_ARMAZENAMENTO)) || {}) };
    } catch {
      return criarEstadoPadrao();
    }
  }

  const estado = carregarEstado();

  function salvarEstado() {
    try {
      localStorage.setItem(CHAVE_ARMAZENAMENTO, JSON.stringify(estado));
    } catch {
      toast("Progresso não salvo", "O navegador bloqueou o armazenamento local.");
    }
  }

  // ===========================================================================
  // Utilidades
  // ===========================================================================
  const $ = (seletor, raiz = document) => raiz.querySelector(seletor);
  const sortear = (minimo, maximo) => Math.floor(Math.random() * (maximo - minimo + 1)) + minimo;
  const escolher = (lista) => lista[sortear(0, lista.length - 1)];
  const divisaoInteira = (dividendo, divisor) => Math.trunc(dividendo / divisor);
  const movimentoReduzido = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function escaparHtml(texto) {
    return String(texto).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  function criarElemento(html) {
    const modelo = document.createElement("template");
    modelo.innerHTML = html.trim();
    return modelo.content.firstElementChild;
  }

  function botao(texto, classe = "btn", atributos = "") {
    return criarElemento(`<button type="button" class="${classe}" ${atributos}>${texto}</button>`);
  }

  function embaralhar(lista) {
    const copia = [...lista];
    for (let i = copia.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copia[i], copia[j]] = [copia[j], copia[i]];
    }
    return copia;
  }

  function dataLocal(deslocamentoDias = 0) {
    const data = new Date();
    data.setDate(data.getDate() + deslocamentoDias);
    return data.toLocaleDateString("sv"); // AAAA-MM-DD
  }

  function normalizarSaida(texto) {
    return texto
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .replace(/\r/g, "")
      .split("\n")
      .map((linha) => linha.trim().replace(/\s+/g, " "))
      .join("\n")
      .replace(/^\n+|\n+$/g, "");
  }

  function saidaConfere(digitado, esperado) {
    const a = normalizarSaida(digitado);
    const b = normalizarSaida(esperado);
    return a === b || a.replace(/ /g, "") === b.replace(/ /g, "");
  }

  const normalizarLacuna = (texto) => texto.replace(/\s+/g, "");

  // ===========================================================================
  // Realce de sintaxe Java
  // ===========================================================================
  const PALAVRAS_CHAVE = new Set(
    "abstract break case catch class continue default do else enum extends final finally for if implements import instanceof interface new null package private protected public return static super switch this throw throws true false try while var record".split(" ")
  );
  const PRIMITIVOS = new Set("int double boolean char long void float byte short".split(" "));

  function realcarJava(codigo) {
    const padrao = /(\/\/.*$)|("(?:[^"\\]|\\.)*")|('(?:[^'\\]|\\.)*')|(\b\d+(?:\.\d+)?[LlfFdD]?\b)|([A-Za-z_]\w*)|([\s\S])/gm;
    let resultado = "";
    let achado;
    while ((achado = padrao.exec(codigo))) {
      const [trecho, comentario, texto, caractere, numero, identificador] = achado;
      const envolver = (classe) => `<span class="${classe}">${escaparHtml(trecho)}</span>`;
      if (comentario) resultado += envolver("c");
      else if (texto || caractere) resultado += envolver("s");
      else if (numero) resultado += envolver("n");
      else if (identificador) {
        if (/^__\d+__$/.test(identificador)) resultado += trecho;
        else if (PRIMITIVOS.has(identificador)) resultado += envolver("ty");
        else if (PALAVRAS_CHAVE.has(identificador)) resultado += envolver("k");
        else if (/^[A-Z]/.test(identificador)) resultado += envolver("ty");
        else if (codigo[padrao.lastIndex] === "(") resultado += envolver("m");
        else resultado += escaparHtml(trecho);
      } else resultado += escaparHtml(trecho);
    }
    return resultado;
  }

  // ===========================================================================
  // Regras de progresso
  // ===========================================================================
  const chaveEtapa = (loteId, indice) => `${loteId}-${indice}`;
  const etapaFeita = (loteId, indice) => Boolean(estado.feitas[chaveEtapa(loteId, indice)]);
  const contarFeitas = (lote) => lote.etapas.filter((_, i) => etapaFeita(lote.id, i)).length;
  const loteCompleto = (lote) => contarFeitas(lote) === lote.etapas.length;
  const faixaAprovada = (faixa) => estado.faixasAprovadas.includes(faixa.id);
  const grausDaFaixa = (faixa) => faixa.lotes.filter((id) => loteCompleto(indiceLotes.get(id).lote)).length;
  const openMatLiberado = () => estado.faixasAprovadas.length > 0;

  function faixaLiberada(faixa) {
    const indice = FAIXAS.indexOf(faixa);
    return indice === 0 || faixaAprovada(FAIXAS[indice - 1]);
  }

  const exameLiberado = (faixa) => faixaLiberada(faixa) && grausDaFaixa(faixa) === faixa.lotes.length;

  function loteLiberado(lote) {
    const { faixa, posicao } = indiceLotes.get(lote.id);
    if (!faixaLiberada(faixa)) return false;
    return posicao === 0 || loteCompleto(indiceLotes.get(faixa.lotes[posicao - 1]).lote);
  }

  // A faixa que você está treinando agora (a primeira ainda não aprovada).
  const faixaEmTreino = () => FAIXAS.find((faixa) => !faixaAprovada(faixa)) || null;

  function proximoPasso() {
    for (const faixa of FAIXAS) {
      if (faixaAprovada(faixa)) continue;
      if (!faixaLiberada(faixa)) return null;
      const pendente = faixa.lotes.map((id) => indiceLotes.get(id).lote).find((lote) => !loteCompleto(lote));
      return pendente ? { tipo: "lote", lote: pendente } : { tipo: "exame", faixa };
    }
    return null;
  }

  function registrarDiaDeTreino() {
    const hoje = dataLocal();
    if (estado.ultimoDia === hoje) return;
    estado.diasSeguidos = estado.ultimoDia === dataLocal(-1) ? estado.diasSeguidos + 1 : 1;
    estado.ultimoDia = hoje;
  }

  function verificarConquistas() {
    const novas = CONQUISTAS.filter((c) => !estado.conquistas.includes(c.id) && c.checar(estado));
    novas.forEach((c) => estado.conquistas.push(c.id));
    return novas;
  }

  // Revisão espaçada: errou, revelou ou precisou de 2+ dicas → volta em 1, 3, 7 e 14 dias.
  function agendarRevisao(chave) {
    estado.revisao[chave] = { nivel: 0, proxima: dataLocal(INTERVALOS_REVISAO[0]) };
  }

  function revisoesDeHoje() {
    const hoje = dataLocal();
    return Object.keys(estado.revisao).filter((chave) => estado.revisao[chave].proxima <= hoje);
  }

  // ===========================================================================
  // Som e celebração
  // ===========================================================================
  let contextoAudio = null;
  const MELODIAS = {
    acerto: [[660, 0], [990, 0.09]],
    erro: [[196, 0], [147, 0.1]],
    grau: [[523, 0], [659, 0.1], [784, 0.2], [1047, 0.3]],
    faixa: [[392, 0], [523, 0.1], [659, 0.2], [784, 0.3], [1047, 0.45], [1319, 0.6]],
  };

  function tocar(nome) {
    if (!estado.somLigado) return;
    try {
      contextoAudio = contextoAudio || new (window.AudioContext || window.webkitAudioContext)();
      const agora = contextoAudio.currentTime;
      MELODIAS[nome].forEach(([frequencia, atraso]) => {
        const oscilador = contextoAudio.createOscillator();
        const volume = contextoAudio.createGain();
        oscilador.type = nome === "erro" ? "triangle" : "sine";
        oscilador.frequency.value = frequencia;
        volume.gain.setValueAtTime(0.0001, agora + atraso);
        volume.gain.exponentialRampToValueAtTime(0.09, agora + atraso + 0.02);
        volume.gain.exponentialRampToValueAtTime(0.0001, agora + atraso + 0.22);
        oscilador.connect(volume).connect(contextoAudio.destination);
        oscilador.start(agora + atraso);
        oscilador.stop(agora + atraso + 0.25);
      });
    } catch {
      /* som é opcional */
    }
  }

  // Fitas nas cores das faixas caindo pela tela.
  function chuvaDeFitas(quantidade = 70) {
    if (movimentoReduzido()) return;
    const tela = $("#festa");
    tela.classList.add("ativo");
    const pincel = tela.getContext("2d");
    tela.width = window.innerWidth * devicePixelRatio;
    tela.height = window.innerHeight * devicePixelRatio;
    pincel.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    const cores = ["#1f4fa3", "#5b2a86", "#6b3f22", "#141416", "#b3121b", "#f6f5f1"];
    const fitas = Array.from({ length: quantidade }, () => ({
      x: Math.random() * window.innerWidth,
      y: -20 - Math.random() * window.innerHeight * 0.5,
      vx: (Math.random() - 0.5) * 2.4,
      vy: 2 + Math.random() * 3,
      rotacao: Math.random() * Math.PI,
      giro: (Math.random() - 0.5) * 0.25,
      largura: 5 + Math.random() * 5,
      altura: 14 + Math.random() * 10,
      cor: escolher(cores),
    }));
    const inicio = performance.now();
    function quadro(agora) {
      pincel.clearRect(0, 0, window.innerWidth, window.innerHeight);
      fitas.forEach((fita) => {
        fita.vy += 0.06;
        fita.x += fita.vx;
        fita.y += fita.vy;
        fita.rotacao += fita.giro;
        pincel.save();
        pincel.translate(fita.x, fita.y);
        pincel.rotate(fita.rotacao);
        pincel.fillStyle = fita.cor;
        pincel.fillRect(-fita.largura / 2, -fita.altura / 2, fita.largura, fita.altura);
        pincel.strokeStyle = "rgba(0,0,0,.3)";
        pincel.strokeRect(-fita.largura / 2, -fita.altura / 2, fita.largura, fita.altura);
        pincel.restore();
      });
      if (agora - inicio < 3200) requestAnimationFrame(quadro);
      else {
        pincel.clearRect(0, 0, window.innerWidth, window.innerHeight);
        tela.classList.remove("ativo");
      }
    }
    requestAnimationFrame(quadro);
  }

  function toast(titulo, texto) {
    const aviso = criarElemento(`<div class="toast"><b>${escaparHtml(titulo)}</b>${escaparHtml(texto)}</div>`);
    $("#toasts").append(aviso);
    setTimeout(() => aviso.remove(), 4200);
  }

  // Faixa desenhada em CSS: cor do corpo + ponta preta (vermelha na faixa preta) com os graus.
  function htmlFaixa(faixa, graus, classeExtra = "") {
    const listras = Array.from({ length: 4 }, (_, i) => `<i class="${i < graus ? "on" : ""}"></i>`).join("");
    return `<span class="faixa ${classeExtra}" style="--cor-faixa:${faixa.cor}" aria-hidden="true"><span class="ponta${faixa.id === "preta" ? " vermelha" : ""}">${listras}</span></span>`;
  }

  const htmlConquistasNovas = (novas) =>
    novas.length
      ? `<ul class="conquistas-novas">${novas.map((c) => `<li><span class="selo">${escaparHtml(c.selo)}</span><span><b>${escaparHtml(c.nome)}</b> ${escaparHtml(c.descricao)}</span></li>`).join("")}</ul>`
      : "";

  // ===========================================================================
  // Painel superior e mapa lateral
  // ===========================================================================
  // --- Ícones desenhados (SVG inline, sem dependências) ----------------------
  const ICONES = {
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    estrela: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z" fill="currentColor"/></svg>',
    cadeado: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="10.5" width="14" height="10" rx="3" fill="currentColor"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>',
    trofeu: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3.5h10v5.5a5 5 0 0 1-10 0z" fill="currentColor"/><path d="M7 5H4v1.5A3.5 3.5 0 0 0 7.5 10M17 5h3v1.5A3.5 3.5 0 0 1 16.5 10" fill="none" stroke="currentColor" stroke-width="2"/><rect x="10.5" y="13.5" width="3" height="4" fill="currentColor"/><rect x="7.5" y="17.5" width="9" height="3" rx="1.2" fill="currentColor"/></svg>',
    chama: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.5 2c.6 3.6 5.5 5.6 5.5 11.3A6 6 0 0 1 6 13.3c0-2.8 1.6-4.7 2.8-6.3.2 2 1.1 3.1 2.2 3.3-.4-3.2.1-6 1.5-8.3z" fill="currentColor"/></svg>',
    raio: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 2L4.5 13.5h6.5L10 22l9.5-12H13z" fill="currentColor"/></svg>',
    alvo: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.6"/><circle cx="12" cy="12" r="4.5" fill="currentColor"/></svg>',
    trilha: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="7" cy="6" r="3.2" fill="currentColor"/><circle cx="17" cy="12" r="3.2" fill="currentColor"/><circle cx="7" cy="18" r="3.2" fill="currentColor"/></svg>',
    revisao: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"/><path d="M4 3.5v4.8h4.8" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    relogio: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2.6"/><path d="M12 9v4.5l3 2" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M9.5 2.5h5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>',
    medalha: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 2h4l2 6H9zM13 2h4l-2 6h-4z" fill="currentColor" opacity=".55"/><circle cx="12" cy="15" r="6.5" fill="currentColor"/></svg>',
  };

  // O mestre: senseizinho desenhado à mão em SVG, com faixa preta de ponta vermelha.
  // humor: "serio" (padrão), "feliz" (acerto) ou "pensando" (erro).
  function mestreSvg(humor = "serio", classe = "mestre") {
    const sobrancelhas = humor === "pensando" ? '<path d="M43 51l11-3M66 52.5h11" stroke="#3c3c3c" stroke-width="3.5" stroke-linecap="round"/>' : '<path d="M43 52.5h11M66 52.5h11" stroke="#3c3c3c" stroke-width="3.5" stroke-linecap="round"/>';
    const boca = humor === "feliz"
      ? '<path d="M49 68q11 13 22 0z" fill="#3c3c3c"/><path d="M54 73q6 4 12 0" fill="#f2967f"/>'
      : humor === "pensando"
        ? '<path d="M53 72q7-3 14 0" fill="none" stroke="#3c3c3c" stroke-width="3.5" stroke-linecap="round"/>'
        : '<path d="M51 70q9 7 18 0" fill="none" stroke="#3c3c3c" stroke-width="3.5" stroke-linecap="round"/>';
    const olhos = humor === "feliz"
      ? '<path d="M45 61q4-5 8 0M67 61q4-5 8 0" fill="none" stroke="#3c3c3c" stroke-width="3.4" stroke-linecap="round"/>'
      : '<circle cx="49" cy="60" r="3.4" fill="#3c3c3c"/><circle cx="71" cy="60" r="3.4" fill="#3c3c3c"/>';
    return `
    <svg class="${classe} humor-${humor}" viewBox="0 0 120 120" aria-hidden="true">
      <path d="M20 120c2-26 18-38 40-38s38 12 40 38z" fill="#ffffff" stroke="#3c3c3c" stroke-width="3.5"/>
      <path d="M46 84l14 20 14-20" fill="none" stroke="#3c3c3c" stroke-width="3.5" stroke-linejoin="round"/>
      <rect x="27" y="104" width="66" height="10" rx="4" fill="#2a2a2e"/>
      <rect x="67" y="104" width="10" height="10" fill="#e5484d"/>
      <circle cx="60" cy="20" r="8.5" fill="#3c3c3c"/>
      <circle cx="60" cy="52" r="29" fill="#f6cba6" stroke="#3c3c3c" stroke-width="3.5"/>
      <path d="M31.5 50c0-27 57-27 57 0-9-9-48-9-57 0z" fill="#3c3c3c"/>
      ${sobrancelhas}${olhos}
      <circle cx="41" cy="67" r="4.5" fill="#f2967f" opacity=".55"/>
      <circle cx="79" cy="67" r="4.5" fill="#f2967f" opacity=".55"/>
      ${boca}
    </svg>`;
  }
  const MESTRE_SVG = mestreSvg("feliz");

  // Paleta da trilha de cada faixa (fundo do banner, sombra 3D, texto).
  const TEMA_FAIXA = {
    branca: { cor: "#f2efe6", escura: "#d6d1c2", tinta: "#3c3c3c", descricao: "Fundamentos: variáveis, decisões e laços" },
    azul: { cor: "#2f6df6", escura: "#1f4fc4", tinta: "#ffffff", descricao: "Estruturas: arrays, strings e métodos" },
    roxa: { cor: "#7b3fc4", escura: "#5a2a96", tinta: "#ffffff", descricao: "Movimento: recursão, ordenação e controle" },
    marrom: { cor: "#9a6138", escura: "#6f4223", tinta: "#ffffff", descricao: "Refino: operadores, texto e coleções" },
    preta: { cor: "#2a2a2e", escura: "#111113", tinta: "#ffffff", descricao: "Maestria: objetos, exceções e eficiência" },
  };

  const META_DIARIA = 5;

  function drillsDeHoje() {
    return estado.meta && estado.meta.data === dataLocal() ? estado.meta.feitos : 0;
  }

  function contarNaMeta() {
    const hoje = dataLocal();
    if (!estado.meta || estado.meta.data !== hoje) estado.meta = { data: hoje, feitos: 0 };
    estado.meta.feitos++;
  }

  function renderizarPainel() {
    const emTreino = faixaEmTreino();
    const faixa = emTreino || FAIXAS[FAIXAS.length - 1];
    const graus = emTreino ? grausDaFaixa(faixa) : 4;
    $("#faixa-topo").innerHTML = htmlFaixa(faixa, graus, "mini");
    $("#faixa-nome").textContent = emTreino ? `${graus}º grau` : "Preta";
    $("#faixa-prox").textContent = faixa.nome;
    $("#pontos").textContent = estado.pontos;
    $("#sequencia").textContent = estado.sequencia;
    $("#dias").textContent = estado.diasSeguidos;
    $("#dias-rotulo").textContent = estado.diasSeguidos === 1 ? "dia seguido" : "dias seguidos";
    $(".hud-dias").classList.toggle("aceso", estado.ultimoDia === dataLocal());
    const botaoSom = $("#som");
    botaoSom.setAttribute("aria-pressed", String(estado.somLigado));
    botaoSom.setAttribute("aria-label", estado.somLigado ? "Desligar som" : "Ligar som");
    botaoSom.classList.toggle("mudo", !estado.somLigado);
  }

  // Navegação principal: lateral no computador, abas embaixo no celular.
  function renderizarMapa() {
    const mapa = $("#mapa");
    const pendentes = revisoesDeHoje().length;
    const itens = [
      { id: "inicio", rotulo: "Aprender", icone: ICONES.trilha, acao: abrirInicio, ativo: ["inicio", "drill", "aula", "fim", "exame"].includes(visaoAtual.tipo) },
      { id: "revisao", rotulo: "Revisão", icone: ICONES.revisao, acao: abrirRevisao, ativo: visaoAtual.tipo === "revisao", contador: pendentes },
      { id: "openMat", rotulo: "Open mat", icone: ICONES.relogio, acao: abrirOpenMat, ativo: visaoAtual.tipo === "openMat", bloqueado: !openMatLiberado() },
      { id: "conquistas", rotulo: "Conquistas", icone: ICONES.medalha, acao: abrirConquistas, ativo: visaoAtual.tipo === "conquistas" },
    ];
    mapa.innerHTML = `<ul class="nav-lista">${itens
      .map(
        (item) => `<li><button type="button" class="nav-item nav-${item.id}" data-ir="${item.id}" aria-current="${item.ativo}" ${item.bloqueado ? 'aria-disabled="true"' : ""}>
          <span class="nav-icone">${item.icone}</span><span class="nav-rotulo">${item.rotulo}</span>
          ${item.contador ? `<span class="nav-contador">${item.contador}</span>` : ""}
        </button></li>`
      )
      .join("")}</ul>`;
    itens.forEach((item) =>
      mapa.querySelector(`[data-ir="${item.id}"]`).addEventListener("click", () => {
        if (item.bloqueado) toast("Open mat fechado", `Passe no exame da faixa branca primeiro, ${NOME_ALUNO}.`);
        else item.acao();
      })
    );
  }

  function atualizarTudo() {
    renderizarPainel();
    renderizarMapa();
  }

  // ===========================================================================
  // Navegação
  // ===========================================================================
  let visaoAtual = { tipo: "inicio" };
  const palco = $("#palco");

  function trocarPalco(conteudo) {
    pararCronometro();
    palco.innerHTML = "";
    palco.append(conteudo);
    palco.focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  // ===========================================================================
  // Aprender: a trilha de faixas e a coluna do mestre
  // ===========================================================================
  const DESLOCAMENTOS = [0, 52, 78, 52, 0, -52, -78, -52];

  function abrirInicio() {
    visaoAtual = { tipo: "inicio" };
    const emTreino = faixaEmTreino();
    const faixaAtual = emTreino || FAIXAS[FAIXAS.length - 1];
    const passo = proximoPasso();
    const pendentes = revisoesDeHoje();
    const novato = !Object.keys(estado.feitas).length;

    let saudacao;
    let achado;
    let acao;
    if (novato) {
      saudacao = `Oss, ${NOME_ALUNO}! Bem-vindo ao meu tatame.`;
      achado = "Toda faixa preta começou pela base. Vamos começar por variáveis e operadores: uma aula curta e quatro drills.";
      acao = { texto: "Começar", executar: () => abrirLote(1) };
    } else if (pendentes.length) {
      saudacao = `${NOME_ALUNO}, ${pendentes.length === 1 ? "um drill pede" : `${pendentes.length} drills pedem`} revisão hoje.`;
      achado = "Revisa antes de aprender algo novo. É a repetição no dia certo que vira reflexo.";
      acao = { texto: "Revisar agora", executar: abrirRevisao };
    } else if (passo?.tipo === "exame") {
      saudacao = `${NOME_ALUNO}, seu exame da ${passo.faixa.nome.toLowerCase()} está liberado!`;
      achado = `${QUESTOES_EXAME} códigos novos, sem dica. Acerte ${ACERTOS_PARA_APROVAR} e eu troco sua faixa.`;
      acao = { texto: "Fazer o exame", executar: () => abrirExame(passo.faixa.id) };
    } else if (passo?.tipo === "lote") {
      const restantes = passo.lote.etapas.length - contarFeitas(passo.lote);
      saudacao = `${NOME_ALUNO}, hoje é dia de ${passo.lote.titulo.charAt(0).toLowerCase()}${passo.lote.titulo.slice(1)}.`;
      achado = restantes === passo.lote.etapas.length ? "Técnica nova. Começa pela minha aula, depois a gente treina." : `${restantes === 1 ? "Falta 1 drill" : `Faltam ${restantes} drills`} para o próximo grau. Bora!`;
      acao = { texto: "Continuar", executar: () => abrirLote(passo.lote.id) };
    } else {
      saudacao = `Oss, ${NOME_ALUNO}. Você é faixa preta.`;
      achado = "Todas as técnicas dominadas. Agora é open mat sem fim.";
      acao = { texto: "Open mat", executar: abrirOpenMat };
    }

    const trilhas = FAIXAS.map((faixa) => {
      const tema = TEMA_FAIXA[faixa.id];
      const liberada = faixaLiberada(faixa);
      const aprovada = faixaAprovada(faixa);
      const graus = grausDaFaixa(faixa);
      const nos = faixa.lotes.map((loteId, indice) => {
        const { lote } = indiceLotes.get(loteId);
        const liberado = loteLiberado(lote);
        const completo = loteCompleto(lote);
        const atual = passo?.tipo === "lote" && passo.lote.id === lote.id;
        const estadoNo = completo ? "completo" : atual ? "atual" : liberado ? "aberto" : "bloqueado";
        const icone = completo ? ICONES.check : liberado ? ICONES.estrela : ICONES.cadeado;
        const feitas = contarFeitas(lote);
        return `
          <li class="passo" style="--x:${DESLOCAMENTOS[indice % DESLOCAMENTOS.length]}px">
            ${atual ? `<span class="balao">${feitas ? "Continuar" : "Começar"}</span>` : ""}
            <button type="button" class="no ${estadoNo}" data-lote="${lote.id}" ${liberado ? "" : "disabled"} aria-label="${escaparHtml(lote.titulo)}: ${completo ? "dominada" : liberado ? `${feitas} de ${lote.etapas.length} drills` : "bloqueada"}">
              ${atual && feitas ? `<svg class="anel" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" pathLength="100" stroke-dasharray="${(feitas / lote.etapas.length) * 100} 100"/></svg>` : ""}
              ${icone}
            </button>
            <span class="passo-nome">${escaparHtml(lote.titulo)}</span>
          </li>`;
      });
      const podeExame = exameLiberado(faixa) || aprovada;
      const exameAtual = passo?.tipo === "exame" && passo.faixa.id === faixa.id;
      nos.push(`
        <li class="passo" style="--x:${DESLOCAMENTOS[4]}px">
          ${exameAtual ? '<span class="balao">Exame!</span>' : ""}
          <button type="button" class="no exame ${aprovada ? "completo" : exameAtual ? "atual" : podeExame ? "aberto" : "bloqueado"}" data-exame="${faixa.id}" ${podeExame ? "" : "disabled"} aria-label="Exame da ${escaparHtml(faixa.nome.toLowerCase())}">
            ${ICONES.trofeu}
          </button>
          <span class="passo-nome">Exame de faixa</span>
        </li>`);
      return `
        <section class="unidade unidade-${faixa.id}${liberada ? "" : " fechada"}" style="--cor:${tema.cor}; --cor-escura:${tema.escura}; --tinta:${tema.tinta}">
          <header class="banner">
            <div>
              <h2>${escaparHtml(faixa.nome)}</h2>
              <p>${escaparHtml(tema.descricao)}</p>
            </div>
            <span class="banner-faixa">${htmlFaixa(faixa, aprovada ? 4 : graus, "media")}<small>${aprovada ? "Graduado" : liberada ? `${graus}/4 graus` : "Fechada"}</small></span>
          </header>
          <ol class="trilha">${nos.join("")}</ol>
        </section>`;
    }).join("");

    const feitosHoje = drillsDeHoje();
    const proximaRevisao = Object.values(estado.revisao).map((r) => r.proxima).sort()[0];
    const ganhas = CONQUISTAS.filter((c) => estado.conquistas.includes(c.id));

    const tela = criarElemento(`
      <div class="aprender">
        <div class="coluna-trilha">${trilhas}</div>
        <aside class="coluna-lado">
          <section class="cartao-mestre">
            ${MESTRE_SVG}
            <div class="fala">
              <h1>${escaparHtml(saudacao)}</h1>
              <p>${escaparHtml(achado)}</p>
            </div>
            <button type="button" class="btn btn-largo" id="acao-principal">${acao.texto}</button>
          </section>

          <section class="cartao-lado">
            <header><h2>Meta do dia</h2><span class="icone-titulo alvo">${ICONES.alvo}</span></header>
            <p class="meta-texto">${feitosHoje >= META_DIARIA ? `Meta batida, ${NOME_ALUNO}! Oss.` : `Resolva ${META_DIARIA} drills hoje`}</p>
            <div class="barra-meta" role="progressbar" aria-valuemin="0" aria-valuemax="${META_DIARIA}" aria-valuenow="${Math.min(feitosHoje, META_DIARIA)}"><span style="width:${Math.min(100, (feitosHoje / META_DIARIA) * 100)}%"></span><b>${Math.min(feitosHoje, META_DIARIA)} / ${META_DIARIA}</b></div>
          </section>

          <section class="cartao-lado">
            <header><h2>Revisão de técnica</h2><span class="icone-titulo revisao">${ICONES.revisao}</span></header>
            ${pendentes.length
              ? `<p>${pendentes.length} ${pendentes.length === 1 ? "drill voltou" : "drills voltaram"} para você fixar hoje.</p><button type="button" class="btn btn-sec btn-largo" id="ir-revisao">Revisar</button>`
              : `<p>${proximaRevisao ? `Nada para hoje. A próxima volta em ${new Date(proximaRevisao + "T12:00").toLocaleDateString("pt-BR", { day: "numeric", month: "short" })}.` : "O que você errar volta aqui em 1, 3, 7 e 14 dias, até virar reflexo."}</p>`}
          </section>

          <section class="cartao-lado">
            <header><h2>Conquistas</h2><span class="icone-titulo medalha">${ICONES.medalha}</span></header>
            <p>${ganhas.length} de ${CONQUISTAS.length} desbloqueadas${ganhas.length ? `. Última: ${escaparHtml(ganhas[ganhas.length - 1].nome)}.` : "."}</p>
            <button type="button" class="btn btn-sec btn-largo" id="ir-conquistas">Ver todas</button>
          </section>

          <section class="cartao-lado como-treino">
            <header><h2>Como eu treino você</h2></header>
            <ul>
              <li><b>Aula antes do drill.</b> Fundamento, exemplo e a armadilha clássica.</li>
              <li><b>Dicas em degraus.</b> Fundamento, como pensar, empurrão. Nunca a resposta.</li>
              <li><b>Revisão no dia certo</b> do que você errou.</li>
              <li><b>Exame para graduar:</b> ${QUESTOES_EXAME} códigos novos, sem dica.</li>
            </ul>
          </section>
        </aside>
      </div>`);

    $("#acao-principal", tela).addEventListener("click", acao.executar);
    $("#ir-revisao", tela)?.addEventListener("click", abrirRevisao);
    $("#ir-conquistas", tela).addEventListener("click", abrirConquistas);
    tela.querySelectorAll("[data-lote]").forEach((b) => b.addEventListener("click", () => abrirLote(Number(b.dataset.lote))));
    tela.querySelectorAll("[data-exame]").forEach((b) => b.addEventListener("click", () => abrirExame(b.dataset.exame)));
    trocarPalco(tela);
    atualizarTudo();
    // Leva a trilha até a técnica atual.
    const atual = palco.querySelector(".no.atual");
    if (atual && atual.getBoundingClientRect().top > window.innerHeight * 0.7) {
      atual.scrollIntoView({ block: "center", behavior: movimentoReduzido() ? "auto" : "smooth" });
    }
  }

  function abrirConquistas() {
    visaoAtual = { tipo: "conquistas" };
    const tela = criarElemento(`
      <section class="pagina-simples">
        <h2>Conquistas</h2>
        <p class="nota">${estado.conquistas.length} de ${CONQUISTAS.length} desbloqueadas, ${NOME_ALUNO}. Cada uma é um hábito de quem programa bem.</p>
        <ul class="grade-conquistas">${CONQUISTAS.map((c) => {
          const ganha = estado.conquistas.includes(c.id);
          return `<li class="conquista${ganha ? " ganha" : ""}"><span class="selo">${escaparHtml(c.selo)}</span><b>${escaparHtml(c.nome)}</b><small>${escaparHtml(c.descricao)}</small></li>`;
        }).join("")}</ul>
      </section>`);
    trocarPalco(tela);
    atualizarTudo();
  }

  function abrirLote(loteId, indiceEtapa) {
    const { lote } = indiceLotes.get(loteId);
    if (!loteLiberado(lote)) return;
    if (!estado.aulasVistas[loteId]) return abrirAula(loteId);
    let indice = indiceEtapa;
    if (indice === undefined) {
      const pendente = lote.etapas.findIndex((_, i) => !etapaFeita(loteId, i));
      indice = pendente === -1 ? 0 : pendente;
    }
    visaoAtual = { tipo: "drill", loteId };
    trocarPalco(montarTelaDrill(lote, indice, false));
    atualizarTudo();
  }

  // ===========================================================================
  // Aula do mestre
  // ===========================================================================
  function abrirAula(loteId) {
    const { lote, faixa, posicao, aula } = indiceLotes.get(loteId);
    visaoAtual = { tipo: "aula", loteId };
    const tela = criarElemento(`
      <article class="aula">
        <p class="rotulo-secao">${escaparHtml(faixa.nome)} · técnica ${posicao + 1} de 4 · aula</p>
        <h2>${escaparHtml(lote.titulo)}</h2>
        <div class="mestre-fala">${mestreSvg("serio")}<blockquote class="fala-mestre"><p>${escaparHtml(aula.analogia)}</p><cite>Seu mestre, para o ${NOME_ALUNO}</cite></blockquote></div>
        <section class="aula-corpo">${aula.explicacao.map((paragrafo) => `<p>${escaparHtml(paragrafo)}</p>`).join("")}</section>
        <h3>Na prática</h3>
        <pre class="codigo"><code>${realcarJava(aula.exemplo)}</code></pre>
        <div class="aula-fechamento">
          <section class="pontos-chave">
            <h3>Guarde isto</h3>
            <ul>${aula.pontosChave.map((ponto) => `<li>${escaparHtml(ponto)}</li>`).join("")}</ul>
          </section>
          <section class="armadilha">
            <h3>A armadilha clássica</h3>
            <p>${escaparHtml(aula.armadilha)}</p>
          </section>
        </div>
        <div class="acoes">
          <button type="button" class="btn grande" id="ir-drills">${estado.aulasVistas[loteId] ? "Voltar aos drills" : `Entendi. Bora para os ${lote.etapas.length} drills`}</button>
        </div>
      </article>`);
    $("#ir-drills", tela).addEventListener("click", () => {
      estado.aulasVistas[loteId] = true;
      salvarEstado();
      abrirLote(loteId);
    });
    trocarPalco(tela);
    atualizarTudo();
  }

  // ===========================================================================
  // Drill
  // ===========================================================================
  let sessao = null;

  function pontosBase(lote, etapa) {
    const { faixa } = indiceLotes.get(lote.id);
    return Math.round(PONTOS_BASE[etapa.tipo] * (1 + FAIXAS.indexOf(faixa) * 0.15));
  }

  function montarTelaDrill(lote, indiceEtapa, modoRevisao) {
    const { faixa, posicao } = indiceLotes.get(lote.id);
    const etapa = lote.etapas[indiceEtapa];
    const jaFeita = etapaFeita(lote.id, indiceEtapa);

    sessao = { lote, indiceEtapa, etapa, modoRevisao, tentativas: 0, dicasUsadas: 0, revelada: false, resolvida: false, inicio: Date.now() };

    const navegacao = modoRevisao
      ? ""
      : lote.etapas.map((_, i) => `<button type="button" data-etapa="${i}" class="${etapaFeita(lote.id, i) ? "feita" : ""}" aria-current="${i === indiceEtapa}">Drill ${i + 1}</button>`).join("") +
        (loteCompleto(lote) ? '<button type="button" data-resumo>Resumo e dever de casa</button>' : "");

    const selo = modoRevisao ? `revisão · +${PONTOS_REVISAO} pontos` : jaFeita ? "já dominado · treino livre" : `até ${Math.round(pontosBase(lote, etapa) * 1.5)} pontos`;

    const progressoLicao = modoRevisao ? 0 : (contarFeitas(lote) / lote.etapas.length) * 100;
    const tela = criarElemento(`
      <article class="tela-drill">
        <div class="barra-licao">
          <button type="button" class="fechar" data-sair aria-label="Voltar para a trilha">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
          </button>
          <div class="progresso-licao" role="progressbar" aria-label="Progresso da técnica" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.round(progressoLicao)}"><span style="width:${Math.max(progressoLicao, 4)}%"></span></div>
          <span class="sequencia-licao" title="Drills seguidos sem errar">${ICONES.estrela}<b>${estado.sequencia}</b></span>
        </div>
        <header class="cab-drill">
          <div>
            <p class="rotulo-secao">${modoRevisao ? `Revisão de técnica · ${revisoesDeHoje().length} para hoje` : `${escaparHtml(faixa.nome)} · técnica ${posicao + 1} de 4`}</p>
            <h2>${escaparHtml(lote.titulo)}</h2>
          </div>
          <button type="button" class="btn sec pequeno" data-aula>Rever a aula</button>
        </header>
        ${navegacao ? `<nav class="etapas-nav" aria-label="Drills da técnica">${navegacao}</nav>` : ""}
        <section class="cartao" id="cartao-etapa">
          <p class="tipo">${ROTULO_TIPO[etapa.tipo]} <span class="vale">${selo}</span></p>
          <div class="enunciado-mestre">${mestreSvg("serio", "mestre mestre-pequeno")}<h3 class="enunciado">${escaparHtml(etapa.enunciado)}</h3></div>
          <div id="corpo-etapa"></div>
          <ol class="trilha-dicas" id="trilha-dicas" hidden></ol>
          <div class="acoes" id="acoes-etapa"></div>
          <div class="retorno" id="retorno" role="status"></div>
        </section>
      </article>`);

    tela.querySelectorAll("[data-etapa]").forEach((b) => b.addEventListener("click", () => abrirLote(lote.id, Number(b.dataset.etapa))));
    $("[data-resumo]", tela)?.addEventListener("click", () => abrirFimDeTecnica(lote.id, false));
    $("[data-aula]", tela).addEventListener("click", () => abrirAula(lote.id));
    $("[data-sair]", tela).addEventListener("click", abrirInicio);

    MONTADORES[etapa.tipo](etapa, $("#corpo-etapa", tela), $("#acoes-etapa", tela));
    adicionarBotoesDeAjuda($("#acoes-etapa", tela));
    return tela;
  }

  function textoBotaoDica() {
    const total = sessao.etapa.dicas.length;
    if (sessao.dicasUsadas >= total) return "Sem mais dicas";
    return `Dica ${sessao.dicasUsadas + 1} de ${total}: ${ROTULOS_DICA[sessao.dicasUsadas].toLowerCase()} (−${PENALIDADE_DICA * 100}%)`;
  }

  // Dicas em degraus: fundamento → como pensar → empurrão. Nenhuma entrega a resposta.
  function adicionarBotoesDeAjuda(acoes) {
    const { dicas } = sessao.etapa;
    const botaoDica = botao(textoBotaoDica(), "btn sec", 'id="botao-dica"');
    botaoDica.hidden = dicas.length === 0;
    botaoDica.addEventListener("click", () => {
      const nivel = sessao.dicasUsadas;
      if (nivel >= dicas.length || sessao.resolvida) return;
      sessao.dicasUsadas++;
      const trilha = $("#trilha-dicas");
      trilha.hidden = false;
      trilha.append(criarElemento(`<li><b>${ROTULOS_DICA[nivel]}</b><span>${escaparHtml(dicas[nivel])}</span></li>`));
      botaoDica.textContent = textoBotaoDica();
      botaoDica.disabled = sessao.dicasUsadas >= dicas.length;
      atualizarBotaoRevelar();
    });
    const botaoRevelar = botao("Mestre, me mostra", "btn sec", 'id="botao-revelar" hidden');
    botaoRevelar.addEventListener("click", revelarResposta);
    acoes.append(botaoDica, botaoRevelar);
  }

  // Só revela depois de tentar de verdade: 3 erros e todas as dicas lidas.
  function atualizarBotaoRevelar() {
    const botaoRevelar = $("#botao-revelar");
    if (botaoRevelar) botaoRevelar.hidden = !(sessao.tentativas >= TENTATIVAS_PARA_REVELAR && sessao.dicasUsadas >= sessao.etapa.dicas.length);
  }

  function mostrarRetorno(tipo, html) {
    const retorno = $("#retorno");
    retorno.className = `retorno ${tipo} mostrar`;
    retorno.innerHTML = html;
  }

  function zerarSequencia() {
    if (estado.sequencia > 0) {
      estado.sequencia = 0;
      salvarEstado();
      renderizarPainel();
      const contadorLicao = $(".sequencia-licao b");
      if (contadorLicao) contadorLicao.textContent = "0";
    }
  }

  function registrarErro(mensagem) {
    sessao.tentativas++;
    zerarSequencia();
    tocar("erro");
    const cartao = $("#cartao-etapa");
    cartao.classList.remove("tremer");
    void cartao.offsetWidth; // reinicia a animação
    cartao.classList.add("tremer");
    const dicasRestantes = sessao.etapa.dicas.length - sessao.dicasUsadas;
    let complemento;
    if (dicasRestantes > 0) complemento = "Pede a próxima dica: ela te mostra um jeito de pensar, não a resposta.";
    else if (sessao.tentativas < TENTATIVAS_PARA_REVELAR) complemento = "Releia as dicas e refaça o teste de mesa no papel.";
    else complemento = "Travou de vez? Me chama que eu mostro. Não rende pontos e o drill volta na sua revisão.";
    mostrarRetorno("nao", `<div class="retorno-mestre">${mestreSvg("pensando", "mestre mestre-mini")}<div><p><b>Ainda não, ${NOME_ALUNO}.</b> ${escaparHtml(mensagem)}</p><p>${complemento}</p></div></div>`);
    atualizarBotaoRevelar();
  }

  function diagnosticarSaida(digitado, etapa) {
    const erroConhecido = Object.keys(etapa.errosComuns).find((errada) => saidaConfere(digitado, errada));
    return erroConhecido ? etapa.errosComuns[erroConhecido] : "A saída não bate. Execute o código linha por linha, anotando o valor de cada variável.";
  }

  function revelarResposta() {
    sessao.revelada = true;
    zerarSequencia();
    REVELADORES[sessao.etapa.tipo](sessao.etapa);
    concluirEtapa();
  }

  // --- Montadores por tipo de drill -------------------------------------------
  const MONTADORES = {
    output(etapa, corpo, acoes) {
      const multilinha = etapa.resposta.includes("\n");
      corpo.innerHTML = `
        <pre class="codigo"><code>${realcarJava(etapa.codigo)}</code></pre>
        <label class="rotulo-campo" for="campo-saida">Saída no console</label>
        <textarea id="campo-saida" class="saida" spellcheck="false" autocomplete="off" placeholder="Digite exatamente o que aparece no console"></textarea>`;
      const campo = $("#campo-saida", corpo);
      const conferir = () => {
        if (sessao.resolvida) return;
        if (!campo.value.trim()) return mostrarRetorno("dica", "<p>Escreva a saída antes de conferir.</p>");
        if (saidaConfere(campo.value, etapa.resposta)) concluirEtapa();
        else registrarErro(diagnosticarSaida(campo.value, etapa));
      };
      campo.addEventListener("keydown", (evento) => {
        if (evento.key === "Enter" && (evento.ctrlKey || evento.metaKey || !multilinha)) {
          evento.preventDefault();
          conferir();
        }
      });
      const botaoConferir = botao("Conferir");
      botaoConferir.addEventListener("click", conferir);
      acoes.append(botaoConferir, criarElemento(`<span class="atalho">${multilinha ? "Ctrl + Enter confere" : "Enter confere"}</span>`));
      setTimeout(() => campo.focus(), 50);
    },

    fill(etapa, corpo, acoes) {
      let html = realcarJava(etapa.codigo);
      etapa.respostas.forEach((aceitas, indice) => {
        const largura = Math.max(3, aceitas[0].length + 2);
        html = html.replace(`__${indice}__`, `<input class="lacuna" data-lacuna="${indice}" style="width:${largura}ch" aria-label="Lacuna ${indice + 1}" spellcheck="false" autocomplete="off">`);
      });
      corpo.innerHTML = `<pre class="codigo"><code>${html}</code></pre>`;
      const campos = [...corpo.querySelectorAll(".lacuna")];
      const conferir = () => {
        if (sessao.resolvida) return;
        let todasCertas = true;
        campos.forEach((campo) => {
          const aceitas = etapa.respostas[Number(campo.dataset.lacuna)].map(normalizarLacuna);
          const certa = aceitas.includes(normalizarLacuna(campo.value));
          campo.classList.toggle("certa", certa);
          campo.classList.toggle("erro", !certa);
          if (!certa) todasCertas = false;
        });
        if (todasCertas) concluirEtapa();
        else registrarErro("Com esse valor o código não compila ou não faz o que o enunciado pede.");
      };
      campos.forEach((campo) =>
        campo.addEventListener("keydown", (evento) => {
          if (evento.key === "Enter") {
            evento.preventDefault();
            conferir();
          }
        })
      );
      const botaoConferir = botao("Conferir");
      botaoConferir.addEventListener("click", conferir);
      acoes.append(botaoConferir, criarElemento('<span class="atalho">Enter confere</span>'));
      setTimeout(() => campos[0]?.focus(), 50);
    },

    choice(etapa, corpo) {
      corpo.innerHTML = `
        <pre class="codigo"><code>${realcarJava(etapa.codigo)}</code></pre>
        <div class="opcoes">${etapa.opcoes.map((opcao, i) => `<button type="button" data-opcao="${i}"><kbd>${i + 1}</kbd> ${escaparHtml(opcao)}</button>`).join("")}</div>`;
      corpo.querySelectorAll("[data-opcao]").forEach((botaoOpcao) =>
        botaoOpcao.addEventListener("click", () => {
          if (sessao.resolvida) return;
          const escolhida = Number(botaoOpcao.dataset.opcao);
          if (escolhida === etapa.resposta) {
            botaoOpcao.classList.add("certa");
            concluirEtapa();
          } else {
            botaoOpcao.classList.add("errada");
            botaoOpcao.disabled = true;
            registrarErro(etapa.porqueNao[escolhida] || "Essa alternativa não é a correta.");
          }
        })
      );
    },

    bug(etapa, corpo) {
      const linhas = etapa.codigo.split("\n");
      corpo.innerHTML = `<div class="linhas-bug" role="group" aria-label="Linhas do código">${linhas
        .map((linha, i) => `<button type="button" data-linha="${i}" aria-label="Linha ${i + 1}: ${escaparHtml(linha.trim())}"><span class="num">${i + 1}</span><code>${realcarJava(linha) || " "}</code></button>`)
        .join("")}</div>`;
      corpo.querySelectorAll("[data-linha]").forEach((botaoLinha) =>
        botaoLinha.addEventListener("click", () => {
          if (sessao.resolvida) return;
          if (Number(botaoLinha.dataset.linha) === etapa.linhaBug) {
            botaoLinha.classList.add("certa");
            concluirEtapa();
          } else {
            botaoLinha.classList.add("errada");
            botaoLinha.disabled = true;
            registrarErro("Essa linha está correta. O defeito está em outro lugar.");
          }
        })
      );
    },

    parsons(etapa, corpo, acoes) {
      const pecas = [...etapa.linhas, ...etapa.distratores].map((texto, id) => ({ id, texto }));
      let disponiveis = embaralhar(pecas);
      let montadas = [];
      corpo.innerHTML = `
        <div class="parsons">
          <div><h4>Peças disponíveis</h4><div class="parsons-col pool" id="pool"></div></div>
          <div><h4>Seu código (clique para devolver)</h4><div class="parsons-col montagem" id="montagem"></div></div>
        </div>`;
      const desenhar = () => {
        const pool = $("#pool", corpo);
        const montagem = $("#montagem", corpo);
        pool.innerHTML = "";
        montagem.innerHTML = montadas.length ? "" : '<p class="vazio">Clique nas peças na ordem em que o código deve rodar.</p>';
        const criarPeca = (peca, daMontagem, destino) => {
          const botaoPeca = criarElemento(`<button type="button"><code>${realcarJava(peca.texto)}</code></button>`);
          botaoPeca.addEventListener("click", () => {
            if (sessao.resolvida) return;
            if (daMontagem) {
              montadas = montadas.filter((p) => p.id !== peca.id);
              disponiveis.push(peca);
            } else {
              disponiveis = disponiveis.filter((p) => p.id !== peca.id);
              montadas.push(peca);
            }
            desenhar();
          });
          destino.append(botaoPeca);
        };
        disponiveis.forEach((peca) => criarPeca(peca, false, pool));
        montadas.forEach((peca) => criarPeca(peca, true, montagem));
      };
      desenhar();

      const conferir = () => {
        if (sessao.resolvida) return;
        const textos = montadas.map((p) => p.texto);
        if (textos.length === etapa.linhas.length && textos.every((t, i) => t === etapa.linhas[i])) return concluirEtapa();
        let certasNoInicio = 0;
        while (certasNoInicio < textos.length && textos[certasNoInicio] === etapa.linhas[certasNoInicio]) certasNoInicio++;
        const pistas = [`As primeiras ${certasNoInicio} linha${certasNoInicio === 1 ? "" : "s"} estão no lugar certo.`];
        if (textos.some((t) => etapa.distratores.includes(t))) pistas.push("Há pelo menos uma peça que não deveria estar aí.");
        if (textos.length < etapa.linhas.length) pistas.push(`O código completo tem ${etapa.linhas.length} linhas.`);
        registrarErro(pistas.join(" "));
      };
      const botaoConferir = botao("Conferir");
      botaoConferir.addEventListener("click", conferir);
      const botaoLimpar = botao("Recomeçar montagem", "btn sec");
      botaoLimpar.addEventListener("click", () => {
        if (sessao.resolvida) return;
        disponiveis = embaralhar(pecas);
        montadas = [];
        desenhar();
      });
      acoes.append(botaoConferir, botaoLimpar);
      sessao.revelarParsons = () => {
        montadas = etapa.linhas.map((texto) => pecas.find((p) => p.texto === texto));
        disponiveis = pecas.filter((p) => !montadas.includes(p));
        desenhar();
      };
    },
  };

  const REVELADORES = {
    output: (etapa) => ($("#campo-saida").value = etapa.resposta),
    fill: (etapa) =>
      document.querySelectorAll(".lacuna").forEach((campo) => {
        campo.value = etapa.respostas[Number(campo.dataset.lacuna)][0];
        campo.classList.add("certa");
      }),
    choice: (etapa) => $(`[data-opcao="${etapa.resposta}"]`).classList.add("certa"),
    bug: (etapa) => $(`[data-linha="${etapa.linhaBug}"]`).classList.add("certa"),
    parsons: () => sessao.revelarParsons(),
  };

  // Atalhos 1–4 na múltipla escolha.
  document.addEventListener("keydown", (evento) => {
    if (document.querySelector(".apresentacao")) return;
    if (!sessao || sessao.resolvida || sessao.etapa.tipo !== "choice" || !["drill", "revisao"].includes(visaoAtual.tipo)) return;
    if (evento.target.closest("input, textarea")) return;
    document.querySelector(`[data-opcao="${Number(evento.key) - 1}"]:not(:disabled)`)?.click();
  });

  // ===========================================================================
  // Pontuação e apresentação do acerto
  // ===========================================================================
  function concluirEtapa() {
    sessao.resolvida = true;
    document.querySelectorAll("#cartao-etapa button, #cartao-etapa input, #cartao-etapa textarea").forEach((el) => (el.disabled = true));
    if (sessao.modoRevisao) return concluirRevisao();

    const { lote, indiceEtapa, etapa } = sessao;
    const { faixa } = indiceLotes.get(lote.id);
    const chave = chaveEtapa(lote.id, indiceEtapa);
    const jaFeita = Boolean(estado.feitas[chave]);
    const segundos = (Date.now() - sessao.inicio) / 1000;
    // "Sem errar" permite dicas: elas custam pontos, mas não quebram a sequência.
    const semErro = sessao.tentativas === 0 && !sessao.revelada;
    const semDica = sessao.dicasUsadas === 0;
    const grausAntes = grausDaFaixa(faixa);
    const loteEstavaCompleto = loteCompleto(lote);
    const partes = [];
    let ganho = 0;

    if (!jaFeita && !sessao.revelada) {
      const base = pontosBase(lote, etapa);
      partes.push(["Drill resolvido", base]);
      ganho += base;
      if (!semDica) {
        const desconto = Math.round(base * PENALIDADE_DICA * sessao.dicasUsadas);
        partes.push([`${sessao.dicasUsadas} ${sessao.dicasUsadas === 1 ? "dica usada" : "dicas usadas"}`, -desconto]);
        ganho -= desconto;
      }
      if (semErro) {
        const bonus = Math.round(ganho * 0.5);
        partes.push(["Sem errar", bonus]);
        ganho += bonus;
      }
    }

    if (semErro) {
      estado.sequencia++;
      estado.melhorSequencia = Math.max(estado.melhorSequencia, estado.sequencia);
      if (!jaFeita && estado.sequencia > 1) {
        const bonus = Math.round(ganho * Math.min(estado.sequencia - 1, 5) * 0.1);
        partes.push([`Sequência ×${estado.sequencia}`, bonus]);
        ganho += bonus;
      }
      if (semDica && segundos < SEGUNDOS_REFLEXO) {
        estado.reflexos++;
        if (!jaFeita) {
          partes.push(["Reflexo", 15]);
          ganho += 15;
        }
      }
    }

    const vaiParaRevisao = sessao.revelada || sessao.tentativas > 0 || sessao.dicasUsadas >= 2;
    if (vaiParaRevisao) agendarRevisao(chave);

    if (!jaFeita) {
      estado.feitas[chave] = { pontos: ganho, semErro, semDica };
      if (etapa.tipo === "bug") estado.bugsAchados++;
      if (etapa.tipo === "parsons") estado.codigosMontados++;
    }
    estado.pontos += ganho;
    registrarDiaDeTreino();
    contarNaMeta();

    const fechouTecnica = !loteEstavaCompleto && loteCompleto(lote);
    if (fechouTecnica && lote.etapas.every((_, i) => {
      const registro = estado.feitas[chaveEtapa(lote.id, i)];
      return registro.semErro && registro.semDica;
    })) estado.tecnicasLimpas++;

    const conquistasNovas = verificarConquistas();
    salvarEstado();
    atualizarTudo();
    const ganhouGrau = grausDaFaixa(faixa) > grausAntes;
    tocar(ganhouGrau ? "grau" : "acerto");

    apresentarAcerto({ lote, faixa, indiceEtapa, etapa, ganho, partes, semErro, jaFeita, segundos, fechouTecnica, ganhouGrau, conquistasNovas, vaiParaRevisao });
  }

  function apresentarAcerto(dados) {
    const { lote, faixa, indiceEtapa, etapa, ganho, partes, semErro, jaFeita, segundos, fechouTecnica, ganhouGrau, conquistasNovas, vaiParaRevisao } = dados;
    const proximaPendente = lote.etapas.findIndex((_, i) => !etapaFeita(lote.id, i));
    const manchete = sessao.revelada ? `Hoje eu mostrei, ${NOME_ALUNO}. Amanhã você faz.` : semErro ? escolher(FRASES_SEM_ERRO) : escolher(FRASES_INSISTENCIA);
    const graus = grausDaFaixa(faixa);

    let provocacao;
    if (fechouTecnica) provocacao = graus === 4 ? `Quarto grau. O exame da ${faixa.nome.toLowerCase()} está liberado.` : "Técnica dominada. Veja o resumo e o dever de casa.";
    else if (proximaPendente !== -1) {
      const restantes = lote.etapas.length - contarFeitas(lote);
      provocacao = restantes === 1 ? "Falta 1 drill para dominar esta técnica." : `Faltam ${restantes} drills para dominar esta técnica.`;
    } else provocacao = "Treino livre concluído.";

    const pontosEtapas = lote.etapas.map((_, i) => `<i class="${etapaFeita(lote.id, i) ? "ok" : ""}${i === indiceEtapa ? " agora" : ""}"></i>`).join("");

    const sobreposicao = criarElemento(`
      <div class="apresentacao" role="dialog" aria-modal="true" aria-labelledby="titulo-acerto">
        <div class="apresentacao-cartao${sessao.revelada ? " revelada" : semErro ? "" : " suada"}">
          <div class="faixa-topo-cartao" style="--cor-faixa:${faixa.cor}; --tinta-faixa:${faixa.tinta}">
            <span>${escaparHtml(lote.titulo)}: drill ${indiceEtapa + 1} de ${lote.etapas.length}</span>
            <span class="pontos grandes">${pontosEtapas}</span>
          </div>
          <div class="titulo-com-mestre">${mestreSvg(sessao.revelada ? "serio" : "feliz", "mestre mestre-acerto")}<div><h2 id="titulo-acerto">${escaparHtml(manchete)}</h2><div class="ganho-total"><b>${ganho > 0 ? "+0" : "0"}</b><span>${jaFeita ? "pontos (drill já dominado, treino livre)" : "pontos"}</span></div></div></div>
          ${partes.length ? `<ul class="partes">${partes.map(([rotulo, valor]) => `<li><span>${escaparHtml(rotulo)}</span><b>${valor < 0 ? "−" + Math.abs(valor) : "+" + valor}</b></li>`).join("")}</ul>` : ""}
          ${semErro ? `<p class="meta-acerto">Resolvido em ${Math.round(segundos)} s. Sequência: ${estado.sequencia}.</p>` : ""}
          <div class="porque"><h3>O mestre explica</h3><p>${escaparHtml(etapa.explicacao)}</p></div>
          ${vaiParaRevisao ? '<p class="nota-revisao">Este drill entrou na sua revisão de técnica e volta amanhã. Repetição é o que transforma entendimento em reflexo.</p>' : ""}
          ${ganhouGrau ? `<div class="novo-grau">${htmlFaixa(faixa, graus, "media")}<span><small>Novo grau</small><b>${escaparHtml(faixa.nome)}, ${graus}º grau</b></span></div>` : ""}
          ${htmlConquistasNovas(conquistasNovas)}
          <p class="provocacao">${escaparHtml(provocacao)}</p>
          <div class="acoes">
            <button type="button" class="btn grande" id="seguir">${fechouTecnica || proximaPendente === -1 ? "Ver resumo da técnica" : "Próximo drill"}</button>
            <button type="button" class="btn sec" id="ficar">Estudar este código</button>
          </div>
        </div>
      </div>`);

    abrirSobreposicao(sobreposicao, () => mostrarExplicacaoNoCartao(etapa));
    animarContagem($(".ganho-total b", sobreposicao), ganho);
    if (ganhouGrau || conquistasNovas.length) chuvaDeFitas(ganhouGrau ? 90 : 40);

    $("#seguir", sobreposicao).addEventListener("click", () => {
      fecharSobreposicao();
      if (fechouTecnica || proximaPendente === -1) abrirFimDeTecnica(lote.id, fechouTecnica);
      else abrirLote(lote.id, proximaPendente);
    });
    $("#ficar", sobreposicao).addEventListener("click", () => {
      fecharSobreposicao();
      mostrarExplicacaoNoCartao(etapa);
    });
  }

  let fecharSobreposicaoAtual = null;

  function abrirSobreposicao(elemento, aoEscapar) {
    document.body.append(elemento);
    document.body.classList.add("travado");
    const aoTeclar = (evento) => {
      if (evento.key === "Escape") {
        fecharSobreposicao();
        aoEscapar?.();
      }
      if (evento.key === "Tab") prenderFoco(evento, elemento);
    };
    document.addEventListener("keydown", aoTeclar);
    fecharSobreposicaoAtual = () => {
      elemento.remove();
      document.body.classList.remove("travado");
      document.removeEventListener("keydown", aoTeclar);
      fecharSobreposicaoAtual = null;
    };
    elemento.querySelector(".btn")?.focus();
  }

  const fecharSobreposicao = () => fecharSobreposicaoAtual?.();

  function mostrarExplicacaoNoCartao(etapa) {
    mostrarRetorno("ok", `<p><b>Certo.</b> ${escaparHtml(etapa.explicacao)}</p>`);
    const { lote, modoRevisao } = sessao;
    const acoes = $("#acoes-etapa");
    acoes.innerHTML = "";
    let seguir;
    if (modoRevisao) {
      seguir = botao(revisoesDeHoje().length ? "Próxima revisão" : "Voltar ao treino");
      seguir.addEventListener("click", () => (revisoesDeHoje().length ? abrirRevisao() : continuarDeOndeParou()));
    } else {
      const proximaPendente = lote.etapas.findIndex((_, i) => !etapaFeita(lote.id, i));
      seguir = botao(proximaPendente === -1 ? "Ver resumo da técnica" : "Próximo drill");
      seguir.addEventListener("click", () => (proximaPendente === -1 ? abrirFimDeTecnica(lote.id, false) : abrirLote(lote.id, proximaPendente)));
    }
    acoes.append(seguir);
    seguir.focus();
  }

  function prenderFoco(evento, recipiente) {
    const focaveis = [...recipiente.querySelectorAll("button:not(:disabled), [href], input, textarea")];
    if (!focaveis.length) return;
    const primeiro = focaveis[0];
    const ultimo = focaveis[focaveis.length - 1];
    if (evento.shiftKey && document.activeElement === primeiro) {
      evento.preventDefault();
      ultimo.focus();
    } else if (!evento.shiftKey && document.activeElement === ultimo) {
      evento.preventDefault();
      primeiro.focus();
    }
  }

  function animarContagem(elemento, alvo) {
    if (alvo <= 0) return;
    if (movimentoReduzido()) {
      elemento.textContent = `+${alvo}`;
      return;
    }
    const inicio = performance.now();
    const passo = (agora) => {
      const progresso = Math.min(1, (agora - inicio) / 700);
      elemento.textContent = `+${Math.round(alvo * (1 - Math.pow(1 - progresso, 3)))}`;
      if (progresso < 1) requestAnimationFrame(passo);
    };
    requestAnimationFrame(passo);
  }

  // ===========================================================================
  // Revisão de técnica (repetição espaçada)
  // ===========================================================================
  function abrirRevisao() {
    const fila = revisoesDeHoje();
    visaoAtual = { tipo: "revisao" };
    if (!fila.length) {
      const agendadas = Object.keys(estado.revisao).length;
      const tela = criarElemento(`
        <article class="cartao">
          <p class="rotulo-secao">Revisão de técnica</p>
          <div class="vazio-mestre">${mestreSvg("feliz")}</div>
          <h2>Revisão em dia, ${NOME_ALUNO}.</h2>
          <p>${agendadas ? `Você tem ${agendadas} ${agendadas === 1 ? "drill agendado" : "drills agendados"} para os próximos dias. Volte amanhã: é a repetição espaçada que fixa.` : "Nada agendado. Tudo o que você errar aparece aqui nos dias certos."}</p>
          <div class="acoes"><button type="button" class="btn grande" id="voltar-treino">Voltar ao treino</button></div>
        </article>`);
      $("#voltar-treino", tela).addEventListener("click", continuarDeOndeParou);
      trocarPalco(tela);
      atualizarTudo();
      return;
    }
    const [loteId, indice] = fila[0].split("-").map(Number);
    trocarPalco(montarTelaDrill(indiceLotes.get(loteId).lote, indice, true));
    atualizarTudo();
  }

  function concluirRevisao() {
    const { lote, indiceEtapa, etapa } = sessao;
    const chave = chaveEtapa(lote.id, indiceEtapa);
    const registro = estado.revisao[chave] || { nivel: 0 };
    const limpa = sessao.tentativas === 0 && sessao.dicasUsadas === 0 && !sessao.revelada;
    let ganho = 0;
    let destino;

    if (limpa) {
      const proximoNivel = registro.nivel + 1;
      ganho = PONTOS_REVISAO;
      estado.revisoesFeitas++;
      estado.sequencia++;
      estado.melhorSequencia = Math.max(estado.melhorSequencia, estado.sequencia);
      if (proximoNivel >= INTERVALOS_REVISAO.length) {
        delete estado.revisao[chave];
        destino = "Técnica fixada. Saiu da sua revisão.";
      } else {
        const dias = INTERVALOS_REVISAO[proximoNivel];
        estado.revisao[chave] = { nivel: proximoNivel, proxima: dataLocal(dias) };
        destino = `Volta em ${dias} dias para firmar de vez.`;
      }
    } else {
      agendarRevisao(chave);
      destino = "Ainda não está no reflexo. Volta amanhã.";
    }
    estado.pontos += ganho;
    registrarDiaDeTreino();
    contarNaMeta();
    const conquistasNovas = verificarConquistas();
    salvarEstado();
    atualizarTudo();
    tocar(limpa ? "acerto" : "erro");

    const restantes = revisoesDeHoje().length;
    const sobreposicao = criarElemento(`
      <div class="apresentacao" role="dialog" aria-modal="true" aria-labelledby="titulo-revisao">
        <div class="apresentacao-cartao">
          <div class="faixa-topo-cartao" style="--cor-faixa:#17171a; --tinta-faixa:#fff"><span>Revisão de técnica: ${escaparHtml(lote.titulo)}</span></div>
          <div class="titulo-com-mestre">${mestreSvg(limpa ? "feliz" : "pensando", "mestre mestre-acerto")}<div><h2 id="titulo-revisao">${limpa ? `Ficou na memória, ${NOME_ALUNO}.` : `Ainda exige esforço, ${NOME_ALUNO}.`}</h2>
          <div class="ganho-total"><b>${ganho ? `+${ganho}` : "0"}</b><span>pontos</span></div></div></div>
          <div class="porque"><h3>O mestre explica</h3><p>${escaparHtml(etapa.explicacao)}</p></div>
          <p class="provocacao">${escaparHtml(destino)} ${restantes ? `Faltam ${restantes} para hoje.` : "Revisão do dia concluída."}</p>
          ${htmlConquistasNovas(conquistasNovas)}
          <div class="acoes"><button type="button" class="btn grande" id="seguir">${restantes ? "Próxima revisão" : "Voltar ao treino"}</button></div>
        </div>
      </div>`);
    abrirSobreposicao(sobreposicao, () => mostrarExplicacaoNoCartao(etapa));
    $("#seguir", sobreposicao).addEventListener("click", () => {
      fecharSobreposicao();
      if (restantes) abrirRevisao();
      else continuarDeOndeParou();
    });
  }

  // ===========================================================================
  // Fim de técnica: resumo, dever de casa e próximo passo
  // ===========================================================================
  function abrirFimDeTecnica(loteId, comemorar) {
    const { lote, faixa, posicao, aula } = indiceLotes.get(loteId);
    visaoAtual = { tipo: "fim", loteId };
    const registros = lote.etapas.map((_, i) => estado.feitas[chaveEtapa(loteId, i)]).filter(Boolean);
    const pontosDaTecnica = registros.reduce((soma, r) => soma + r.pontos, 0);
    const semErro = registros.filter((r) => r.semErro).length;
    const deverFeito = Boolean(estado.deveres[loteId]);
    const passo = proximoPasso();
    const graus = grausDaFaixa(faixa);

    let chamada = "";
    if (passo?.tipo === "lote") chamada = `<p>Próxima técnica: <b>${escaparHtml(passo.lote.titulo)}</b>.</p><button type="button" class="btn grande" id="ir-proximo">Ir para a aula</button>`;
    else if (passo?.tipo === "exame") chamada = `<p>Quatro graus na ${escaparHtml(passo.faixa.nome.toLowerCase())}. Hora de provar que sabe sem ajuda.</p><button type="button" class="btn grande" id="ir-exame">Fazer o exame de faixa</button>`;
    else if (openMatLiberado()) chamada = `<p>Todas as técnicas liberadas estão dominadas. O open mat te espera.</p><button type="button" class="btn grande" id="ir-open-mat">Entrar no open mat</button>`;

    const tela = criarElemento(`
      <article class="fim-tecnica">
        <section class="cartao">
          <p class="rotulo-secao">${escaparHtml(faixa.nome)} · técnica ${posicao + 1} de 4</p>
          <div class="medalha-tecnica">${ICONES.check}</div>
          <h2>Técnica dominada: ${escaparHtml(lote.titulo)}</h2>
          <p class="nota">Oss, ${NOME_ALUNO}. Mais um grau na sua ${escaparHtml(faixa.nome.toLowerCase())}.</p>
          <div class="resumo">
            <div><b>${pontosDaTecnica}</b><span>pontos nesta técnica</span></div>
            <div><b>${semErro}/${lote.etapas.length}</b><span>drills sem errar</span></div>
            <div>${htmlFaixa(faixa, graus, "media")}<span>${graus} de 4 graus</span></div>
          </div>
          ${aula ? `<div class="porque"><h3>Leve daqui</h3><ul>${aula.pontosChave.map((p) => `<li>${escaparHtml(p)}</li>`).join("")}</ul></div>` : ""}
        </section>

        <section class="cartao">
          <p class="tipo">Dever de casa no seu IDE <span class="vale">${deverFeito ? "concluído" : `+${PONTOS_DEVER} pontos`}</span></p>
          <h3 class="enunciado">${escaparHtml(lote.bonus.enunciado)}</h3>
          <p class="nota">Ler código é metade do caminho; a outra metade é escrever do zero. Abra o IntelliJ ou o VS Code, escreva, rode e só então compare com a solução.</p>
          <details>
            <summary>Ver uma solução possível</summary>
            <pre class="codigo"><code>${realcarJava(lote.bonus.solucao)}</code></pre>
          </details>
          <div class="acoes"><button type="button" class="btn" id="dever-feito" ${deverFeito ? "disabled" : ""}>${deverFeito ? "Dever concluído" : "Escrevi e rodei no meu IDE"}</button></div>
        </section>

        ${chamada ? `<section class="proximo">${chamada}</section>` : ""}
      </article>`);

    $("#dever-feito", tela).addEventListener("click", (evento) => {
      const botaoDever = evento.currentTarget;
      estado.deveres[loteId] = true;
      estado.pontos += PONTOS_DEVER;
      const novas = verificarConquistas();
      salvarEstado();
      atualizarTudo();
      tocar("acerto");
      botaoDever.disabled = true;
      botaoDever.textContent = "Dever concluído";
      toast(`+${PONTOS_DEVER} pontos`, `Boa, ${NOME_ALUNO}. Código que você escreveu é código que você aprendeu.`);
      novas.forEach((c) => toast(`Conquista: ${c.nome}`, c.descricao));
    });
    $("#ir-proximo", tela)?.addEventListener("click", () => abrirLote(passo.lote.id));
    $("#ir-exame", tela)?.addEventListener("click", () => abrirExame(passo.faixa.id));
    $("#ir-open-mat", tela)?.addEventListener("click", abrirOpenMat);

    trocarPalco(tela);
    atualizarTudo();
    if (comemorar) {
      tocar("grau");
      chuvaDeFitas(70);
    }
  }

  // ===========================================================================
  // Geradores de questões (exame de faixa e open mat)
  // ===========================================================================
  const NOMES = ["Ana", "Bia", "Caio", "Duda", "Enzo", "Lia"];
  const GOLPES = ["KIMURA", "ARMLOCK", "TRIANGULO", "OMOPLATA", "GUARDA", "MONTADA", "PASSAGEM", "RASPAGEM"];

  const GERADORES = {
    operadores() {
      const pontos = sortear(11, 79);
      const lutas = sortear(2, 9);
      return { conceito: "Operadores", codigo: `int pontos = ${pontos};\nint lutas = ${lutas};\nSystem.out.println(pontos / lutas + pontos % lutas);`, resposta: String(divisaoInteira(pontos, lutas) + (pontos % lutas)) };
    },
    condicional() {
      const nota = sortear(0, 10);
      const conceito = nota >= 9 ? "A" : nota >= 7 ? "B" : nota >= 5 ? "C" : "D";
      return {
        conceito: "Condicionais",
        codigo: `int nota = ${nota};\nif (nota >= 9) System.out.println("A");\nelse if (nota >= 7) System.out.println("B");\nelse if (nota >= 5) System.out.println("C");\nelse System.out.println("D");`,
        resposta: conceito,
      };
    },
    forSoma() {
      const inicio = sortear(0, 4);
      const fim = sortear(9, 20);
      const passo = sortear(2, 4);
      let soma = 0;
      for (let i = inicio; i <= fim; i += passo) soma += i;
      return { conceito: "Laço for", codigo: `int soma = 0;\nfor (int i = ${inicio}; i <= ${fim}; i += ${passo}) {\n    soma += i;\n}\nSystem.out.println(soma);`, resposta: String(soma) };
    },
    whileDigitos() {
      const original = sortear(100, 99999);
      let numero = original;
      let soma = 0;
      while (numero > 0) {
        soma += numero % 10;
        numero = divisaoInteira(numero, 10);
      }
      return { conceito: "Laço while", codigo: `int codigo = ${original};\nint soma = 0;\nwhile (codigo > 0) {\n    soma += codigo % 10;\n    codigo /= 10;\n}\nSystem.out.println(soma);`, resposta: String(soma) };
    },
    whileMultiplica() {
      const limite = sortear(20, 300);
      const fator = sortear(2, 4);
      let valor = 1;
      while (valor < limite) valor *= fator;
      return { conceito: "Laço while", codigo: `int valor = 1;\nwhile (valor < ${limite}) {\n    valor *= ${fator};\n}\nSystem.out.println(valor);`, resposta: String(valor) };
    },
    arrayPares() {
      const leituras = Array.from({ length: 6 }, () => sortear(-9, 20));
      return {
        conceito: "Arrays",
        codigo: `int[] leituras = {${leituras.join(", ")}};\nint pares = 0;\nfor (int leitura : leituras) {\n    if (leitura % 2 == 0) pares++;\n}\nSystem.out.println(pares);`,
        resposta: String(leituras.filter((l) => l % 2 === 0).length),
      };
    },
    arrayMenor() {
      const notas = Array.from({ length: 5 }, () => sortear(-5, 30));
      return {
        conceito: "Arrays",
        codigo: `int[] notas = {${notas.join(", ")}};\nint posicaoMenor = 0;\nfor (int i = 1; i < notas.length; i++) {\n    if (notas[i] < notas[posicaoMenor]) posicaoMenor = i;\n}\nSystem.out.println(posicaoMenor);`,
        resposta: String(notas.indexOf(Math.min(...notas))),
      };
    },
    charAt() {
      const golpe = escolher(GOLPES);
      const indice = sortear(0, golpe.length - 1);
      return { conceito: "Strings", codigo: `String golpe = "${golpe}";\nSystem.out.println(golpe.charAt(${indice}) + "" + golpe.length());`, resposta: golpe[indice] + golpe.length };
    },
    rotacao() {
      const golpe = escolher(GOLPES);
      const corte = sortear(1, golpe.length - 1);
      return {
        conceito: "Strings",
        codigo: `String golpe = "${golpe}";\nString girado = golpe.substring(${corte}) + golpe.substring(0, ${corte});\nSystem.out.println(girado.toLowerCase());`,
        resposta: (golpe.slice(corte) + golpe.slice(0, corte)).toLowerCase(),
      };
    },
    metodos() {
      const a = sortear(2, 9);
      const b = sortear(1, 9);
      return {
        conceito: "Métodos",
        codigo: `static int triplo(int valor) { return valor * 3; }\nstatic int diferenca(int x, int y) { return x - y; }\n\n// dentro do main:\nSystem.out.println(diferenca(triplo(${a}), ${b}));`,
        resposta: String(a * 3 - b),
      };
    },
    aninhado() {
      const linhas = sortear(2, 5);
      const colunas = sortear(2, 5);
      let contador = 0;
      for (let i = 0; i < linhas; i++) for (let j = 0; j < colunas; j++) if ((i + j) % 2 === 0) contador++;
      return {
        conceito: "Laços aninhados",
        codigo: `int contador = 0;\nfor (int i = 0; i < ${linhas}; i++) {\n    for (int j = 0; j < ${colunas}; j++) {\n        if ((i + j) % 2 == 0) contador++;\n    }\n}\nSystem.out.println(contador);`,
        resposta: String(contador),
      };
    },
    recursao() {
      const numero = sortear(3, 12);
      let soma = 0;
      for (let n = numero; n > 0; n -= 2) soma += n;
      return {
        conceito: "Recursão",
        codigo: `static int somaAlternada(int n) {\n    if (n <= 0) return 0;\n    return n + somaAlternada(n - 2);\n}\n\n// dentro do main:\nSystem.out.println(somaAlternada(${numero}));`,
        resposta: String(soma),
      };
    },
    bolha() {
      const valores = embaralhar([1, 2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 4);
      const copia = [...valores];
      for (let j = 0; j < copia.length - 1; j++) if (copia[j] > copia[j + 1]) [copia[j], copia[j + 1]] = [copia[j + 1], copia[j]];
      return {
        conceito: "Ordenação (uma passada)",
        codigo: `int[] pesos = {${valores.join(", ")}};\nfor (int j = 0; j < pesos.length - 1; j++) {\n    if (pesos[j] > pesos[j + 1]) {\n        int aux = pesos[j]; pesos[j] = pesos[j + 1]; pesos[j + 1] = aux;\n    }\n}\nSystem.out.println(Arrays.toString(pesos));`,
        resposta: `[${copia.join(", ")}]`,
      };
    },
    switchCascata() {
      const opcao = sortear(1, 4);
      const saidas = { 1: "AB", 2: "B", 3: "CD", 4: "D" };
      return {
        conceito: "switch",
        codigo: `int opcao = ${opcao};\nswitch (opcao) {\n    case 1: System.out.print("A");\n    case 2: System.out.print("B");\n        break;\n    case 3: System.out.print("C");\n    default: System.out.print("D");\n}`,
        resposta: saidas[opcao],
      };
    },
    doWhile() {
      const inicial = sortear(5, 15);
      const limite = sortear(1, 25);
      let senha = inicial;
      do senha += 3;
      while (senha < limite);
      return { conceito: "do-while", codigo: `int senha = ${inicial};\ndo {\n    senha += 3;\n} while (senha < ${limite});\nSystem.out.println(senha);`, resposta: String(senha) };
    },
    continueBreak() {
      const pular = sortear(2, 4);
      const parar = sortear(pular + 1, 8);
      let saida = "";
      for (let i = 1; i <= 8; i++) {
        if (i === pular) continue;
        if (i === parar) break;
        saida += i;
      }
      return {
        conceito: "break e continue",
        codigo: `for (int i = 1; i <= 8; i++) {\n    if (i == ${pular}) continue;\n    if (i == ${parar}) break;\n    System.out.print(i);\n}`,
        resposta: saida,
      };
    },
    ternario() {
      const numero = sortear(1, 40);
      const resultado = numero % 3 === 0 ? divisaoInteira(numero, 3) : numero * 2 + 1;
      return { conceito: "Ternário", codigo: `int numero = ${numero};\nint resultado = numero % 3 == 0 ? numero / 3 : numero * 2 + 1;\nSystem.out.println(resultado);`, resposta: String(resultado) };
    },
    incremento() {
      const inicial = sortear(1, 9);
      return {
        conceito: "Incremento",
        codigo: `int contador = ${inicial};\nint total = contador++ * 2 + contador;\nSystem.out.println(contador + " " + total);`,
        resposta: `${inicial + 1} ${inicial * 2 + inicial + 1}`,
      };
    },
    lista() {
      const nomes = embaralhar(NOMES).slice(0, 3);
      const removido = sortear(0, 2);
      const resultado = [...nomes];
      resultado.splice(removido, 1);
      resultado.unshift("Rui");
      return {
        conceito: "ArrayList",
        codigo: `List<String> fila = new ArrayList<>(List.of(${nomes.map((n) => `"${n}"`).join(", ")}));\nfila.remove(${removido});\nfila.add(0, "Rui");\nSystem.out.println(fila);`,
        resposta: `[${resultado.join(", ")}]`,
      };
    },
    mapa() {
      const inicial = sortear(1, 9);
      const outro = sortear(1, 9);
      const soma = sortear(2, 6);
      return {
        conceito: "HashMap",
        codigo: `Map<String, Integer> vitorias = new HashMap<>();\nvitorias.put("ana", ${inicial});\nvitorias.put("bia", ${outro});\nvitorias.put("ana", vitorias.get("ana") + ${soma});\nSystem.out.println(vitorias.get("ana") + " " + vitorias.size());`,
        resposta: `${inicial + soma} 2`,
      };
    },
    objeto() {
      const primeira = sortear(1, 9);
      const segunda = sortear(1, 9);
      return {
        conceito: "Classes e objetos",
        codigo: `class Placar {\n    int pontos;\n    void marcar(int quantidade) { pontos += quantidade; }\n}\n\n// dentro do main:\nPlacar placar = new Placar();\nPlacar mesmo = placar;\nplacar.marcar(${primeira});\nmesmo.marcar(${segunda});\nSystem.out.println(placar.pontos);`,
        resposta: String(primeira + segunda),
      };
    },
    excecao() {
      const tamanho = sortear(2, 5);
      const indice = sortear(0, 6);
      return {
        conceito: "Exceções",
        codigo: `try {\n    int[] golpes = new int[${tamanho}];\n    golpes[${indice}] = 1;\n    System.out.print("A");\n} catch (ArrayIndexOutOfBoundsException erro) {\n    System.out.print("B");\n} finally {\n    System.out.print("C");\n}`,
        resposta: indice >= tamanho ? "BC" : "AC",
      };
    },
    diagonal() {
      const matriz = Array.from({ length: 3 }, () => Array.from({ length: 3 }, () => sortear(1, 9)));
      return {
        conceito: "Matrizes",
        codigo: `int[][] tatame = {${matriz.map((l) => `{${l.join(", ")}}`).join(", ")}};\nint soma = 0;\nfor (int i = 0; i < tatame.length; i++) {\n    soma += tatame[i][tatame.length - 1 - i];\n}\nSystem.out.println(soma);`,
        resposta: String(matriz[0][2] + matriz[1][1] + matriz[2][0]),
      };
    },
    doisPonteiros() {
      const valores = embaralhar([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).slice(0, 6).sort((a, b) => a - b);
      const alvo = valores[sortear(0, 2)] + valores[sortear(3, 5)];
      let esquerda = 0;
      let direita = valores.length - 1;
      while (esquerda < direita) {
        const soma = valores[esquerda] + valores[direita];
        if (soma === alvo) break;
        if (soma < alvo) esquerda++;
        else direita--;
      }
      return {
        conceito: "Dois ponteiros",
        codigo: `int[] v = {${valores.join(", ")}};\nint esquerda = 0, direita = v.length - 1;\nwhile (esquerda < direita) {\n    int soma = v[esquerda] + v[direita];\n    if (soma == ${alvo}) break;\n    if (soma < ${alvo}) esquerda++;\n    else direita--;\n}\nSystem.out.println(esquerda + " " + direita);`,
        resposta: `${esquerda} ${direita}`,
      };
    },
  };

  // Tela de questão gerada, usada no exame e no open mat.
  function htmlQuestaoGerada(prefixo) {
    return `
      <p class="tipo" id="${prefixo}-conceito"></p>
      <h3 class="enunciado">O que é impresso?</h3>
      <pre class="codigo"><code id="${prefixo}-codigo"></code></pre>
      <input class="saida-linha" id="${prefixo}-campo" spellcheck="false" autocomplete="off" aria-label="Sua resposta" placeholder="Resposta + Enter">`;
  }

  function mostrarQuestao(prefixo, questao) {
    $(`#${prefixo}-conceito`).textContent = questao.conceito;
    $(`#${prefixo}-codigo`).innerHTML = realcarJava(questao.codigo);
    const campo = $(`#${prefixo}-campo`);
    campo.value = "";
    campo.disabled = false;
    campo.focus();
  }

  // ===========================================================================
  // Exame de faixa
  // ===========================================================================
  function abrirExame(faixaId) {
    const faixa = FAIXAS.find((f) => f.id === faixaId);
    if (!exameLiberado(faixa) && !faixaAprovada(faixa)) return;
    visaoAtual = { tipo: "exame", faixaId };
    const proxima = FAIXAS[FAIXAS.indexOf(faixa) + 1];
    const nomeFaixa = escaparHtml(faixa.nome.toLowerCase());
    const tela = criarElemento(`
      <article class="exame">
        <section class="cartao">
          <div class="trofeu-exame">${ICONES.trofeu}</div>
          <p class="rotulo-secao">Exame de faixa</p>
          <h2>${faixaAprovada(faixa) ? `Refazer o exame da ${nomeFaixa}` : `Hora do exame da ${nomeFaixa}.`}</h2>
          <div class="mestre-fala">${mestreSvg("serio")}<blockquote class="fala-mestre"><p>${NOME_ALUNO}, agora é sem dica e sem eu do seu lado. São ${QUESTOES_EXAME} códigos que você nunca viu, das técnicas desta faixa. Acerte ${ACERTOS_PARA_APROVAR} e ${proxima ? `eu amarro a ${escaparHtml(proxima.nome.toLowerCase())} na sua cintura` : "você sai daqui faixa preta"}.</p><cite>Seu mestre, para o ${NOME_ALUNO}</cite></blockquote></div>
          <p class="nota">Sem limite de tempo. Pegue papel e faça teste de mesa. Reprovar não custa nada: dá para tentar de novo com questões novas.</p>
          <div class="acoes"><button type="button" class="btn grande" id="iniciar-exame">Começar o exame</button></div>
        </section>
      </article>`);
    $("#iniciar-exame", tela).addEventListener("click", () => iniciarExame(faixa));
    trocarPalco(tela);
    atualizarTudo();
  }

  function iniciarExame(faixa) {
    const geradores = embaralhar(faixa.geradores);
    const questoes = Array.from({ length: QUESTOES_EXAME }, (_, i) => GERADORES[geradores[i % geradores.length]]());
    const prova = { faixa, questoes, indice: 0, acertos: 0, respondida: false };
    const tela = criarElemento(`
      <article class="exame">
        <section class="cartao">
          <div class="placar-exame">
            <span id="exame-progresso"></span>
            <span class="marcas" id="exame-marcas">${questoes.map(() => "<i></i>").join("")}</span>
          </div>
          ${htmlQuestaoGerada("exame")}
          <div class="acoes">
            <button type="button" class="btn" id="exame-conferir">Conferir</button>
            <button type="button" class="btn" id="exame-proxima" hidden>Próxima questão</button>
          </div>
          <p class="turno-retorno" id="exame-retorno" role="status"></p>
        </section>
      </article>`);
    trocarPalco(tela);

    const mostrarAtual = () => {
      prova.respondida = false;
      $("#exame-progresso").textContent = `Questão ${prova.indice + 1} de ${QUESTOES_EXAME}`;
      $("#exame-retorno").textContent = "";
      $("#exame-retorno").className = "turno-retorno";
      $("#exame-conferir").hidden = false;
      $("#exame-proxima").hidden = true;
      mostrarQuestao("exame", prova.questoes[prova.indice]);
    };
    const conferir = () => {
      const campo = $("#exame-campo");
      if (prova.respondida || !campo.value.trim()) return;
      prova.respondida = true;
      campo.disabled = true;
      const questao = prova.questoes[prova.indice];
      const certo = saidaConfere(campo.value, questao.resposta);
      $("#exame-marcas").children[prova.indice].className = certo ? "ok" : "erro";
      if (certo) {
        prova.acertos++;
        $("#exame-retorno").textContent = "Certo.";
        $("#exame-retorno").className = "turno-retorno ok";
        tocar("acerto");
      } else {
        $("#exame-retorno").textContent = `Errado. A saída era: ${questao.resposta.replace(/\n/g, " / ")}`;
        $("#exame-retorno").className = "turno-retorno nao";
        tocar("erro");
      }
      $("#exame-conferir").hidden = true;
      const proxima = $("#exame-proxima");
      proxima.hidden = false;
      proxima.textContent = prova.indice === QUESTOES_EXAME - 1 ? "Ver resultado" : "Próxima questão";
      proxima.focus();
    };
    $("#exame-campo").addEventListener("keydown", (evento) => {
      if (evento.key === "Enter") {
        evento.preventDefault();
        conferir();
      }
    });
    $("#exame-conferir").addEventListener("click", conferir);
    $("#exame-proxima").addEventListener("click", () => {
      prova.indice++;
      if (prova.indice < QUESTOES_EXAME) mostrarAtual();
      else encerrarExame(prova);
    });
    mostrarAtual();
  }

  function encerrarExame(prova) {
    const { faixa, acertos } = prova;
    const aprovado = acertos >= ACERTOS_PARA_APROVAR;
    const primeiraVez = aprovado && !faixaAprovada(faixa);
    const proxima = FAIXAS[FAIXAS.indexOf(faixa) + 1];
    if (primeiraVez) {
      estado.faixasAprovadas.push(faixa.id);
      estado.pontos += PONTOS_EXAME;
    }
    registrarDiaDeTreino();
    const novas = verificarConquistas();
    salvarEstado();
    atualizarTudo();

    if (!aprovado) {
      tocar("erro");
      const tela = criarElemento(`
        <article class="exame">
          <section class="cartao">
            <p class="rotulo-secao">Exame de faixa</p>
            <h2>${acertos} de ${QUESTOES_EXAME}. Ainda não.</h2>
            <div class="mestre-fala">${mestreSvg("serio")}<blockquote class="fala-mestre"><p>${NOME_ALUNO}, faixa não se ganha, se conquista. Volta nas técnicas em que errou, faz a revisão e me chama de novo. Eu confio em você. As questões serão outras.</p><cite>Seu mestre, para o ${NOME_ALUNO}</cite></blockquote></div>
            <div class="acoes">
              <button type="button" class="btn grande" id="refazer">Tentar de novo</button>
              <button type="button" class="btn sec" id="voltar">Voltar ao treino</button>
            </div>
          </section>
        </article>`);
      $("#refazer", tela).addEventListener("click", () => iniciarExame(faixa));
      $("#voltar", tela).addEventListener("click", continuarDeOndeParou);
      trocarPalco(tela);
      return;
    }

    const faixaNova = primeiraVez ? proxima : null;
    const titulo = !primeiraVez ? `Aprovado de novo, ${NOME_ALUNO}.` : faixaNova ? `Oss, ${NOME_ALUNO}. ${faixaNova.nome}.` : `Oss, ${NOME_ALUNO}. Faixa preta.`;
    const texto = !primeiraVez
      ? "Você já tinha essa graduação. Bom ver a técnica firme."
      : faixaNova
        ? `${acertos} de ${QUESTOES_EXAME}. Eu tiro a sua ${faixa.nome.toLowerCase()} e amarro a ${faixaNova.nome.toLowerCase()}. Tenho orgulho de você. Novas técnicas liberadas.`
        : `${acertos} de ${QUESTOES_EXAME}. Vinte técnicas, cinco exames. Faixa preta não é o fim, meu amigo: é quando você começa a aprender de verdade.`;
    const faixaExibida = faixaNova || faixa;

    tocar("faixa");
    chuvaDeFitas(primeiraVez ? 160 : 60);
    const sobreposicao = criarElemento(`
      <div class="apresentacao cerimonia" role="dialog" aria-modal="true" aria-labelledby="titulo-cerimonia">
        <div class="apresentacao-cartao">
          <div class="faixa-cerimonia">${htmlFaixa(faixaExibida, 0, "gigante")}</div>
          <h2 id="titulo-cerimonia">${escaparHtml(titulo)}</h2>
          <p class="provocacao">${escaparHtml(texto)}</p>
          ${primeiraVez ? `<div class="ganho-total"><b>+${PONTOS_EXAME}</b><span>pontos</span></div>` : ""}
          ${htmlConquistasNovas(novas)}
          <div class="acoes"><button type="button" class="btn grande" id="seguir">${faixaNova ? "Começar a nova faixa" : "Voltar ao treino"}</button></div>
        </div>
      </div>`);
    abrirSobreposicao(sobreposicao, continuarDeOndeParou);
    $("#seguir", sobreposicao).addEventListener("click", () => {
      fecharSobreposicao();
      continuarDeOndeParou();
    });
  }

  // ===========================================================================
  // Open mat: treino livre infinito contra o relógio
  // ===========================================================================
  let cronometro = null;
  function pararCronometro() {
    if (cronometro) clearInterval(cronometro);
    cronometro = null;
  }

  function geradoresLiberados() {
    const nomes = new Set();
    FAIXAS.filter(faixaAprovada).forEach((faixa) => faixa.geradores.forEach((nome) => nomes.add(nome)));
    return [...nomes];
  }

  function abrirOpenMat() {
    if (!openMatLiberado()) return;
    visaoAtual = { tipo: "openMat" };
    const tela = criarElemento(`
      <article class="open-mat-tela">
        <section class="cartao escuro">
          <p class="rotulo-secao">Open mat</p>
          <h2>Treino livre, sem fim.</h2>
          <p>${DURACAO_OPEN_MAT} segundos de códigos gerados na hora, só das técnicas das faixas que você já conquistou. Cada acerto vale ${PONTOS_OPEN_MAT} pontos; errar custa 5 segundos e pular custa 3.</p>
          <div class="resumo"><div><b>${estado.recordeOpenMat}</b><span>seu recorde</span></div><div><b>${geradoresLiberados().length}</b><span>tipos de questão liberados</span></div></div>
          <div class="acoes"><button type="button" class="btn grande claro" id="iniciar-open-mat">Começar</button></div>
        </section>
      </article>`);
    $("#iniciar-open-mat", tela).addEventListener("click", iniciarOpenMat);
    trocarPalco(tela);
    atualizarTudo();
  }

  function iniciarOpenMat() {
    const tela = criarElemento(`
      <article class="open-mat-tela">
        <section class="cartao escuro">
          <div class="placar">
            <div><b id="om-acertos">0</b><span>acertos</span></div>
            <div class="relogio"><div class="relogio-barra"><div id="om-barra"></div></div><span id="om-tempo">${DURACAO_OPEN_MAT}s</span></div>
            <div><b>${estado.recordeOpenMat}</b><span>recorde</span></div>
          </div>
          ${htmlQuestaoGerada("om")}
          <div class="acoes">
            <button type="button" class="btn claro" id="om-conferir">Conferir</button>
            <button type="button" class="btn sec claro-sec" id="om-pular">Pular (−3 s)</button>
          </div>
          <p class="turno-retorno" id="om-retorno" role="status"></p>
        </section>
      </article>`);
    trocarPalco(tela);

    const geradores = geradoresLiberados();
    const rodada = { acertos: 0, erros: 0, fimEm: Date.now() + DURACAO_OPEN_MAT * 1000, questao: null };
    const proxima = () => {
      rodada.questao = GERADORES[escolher(geradores)]();
      mostrarQuestao("om", rodada.questao);
    };
    const conferir = () => {
      const campo = $("#om-campo");
      if (!campo.value.trim()) return;
      if (saidaConfere(campo.value, rodada.questao.resposta)) {
        rodada.acertos++;
        $("#om-acertos").textContent = rodada.acertos;
        $("#om-retorno").textContent = escolher(["Isso.", "Mais um.", "Fluindo.", "Certo.", "Segue o treino."]);
        $("#om-retorno").className = "turno-retorno ok";
        tocar("acerto");
      } else {
        rodada.erros++;
        rodada.fimEm -= 5000;
        $("#om-retorno").textContent = `A anterior era ${rodada.questao.resposta.replace(/\n/g, " / ")}. −5 s`;
        $("#om-retorno").className = "turno-retorno nao";
        tocar("erro");
      }
      proxima();
    };
    $("#om-campo").addEventListener("keydown", (evento) => {
      if (evento.key === "Enter") {
        evento.preventDefault();
        conferir();
      }
    });
    $("#om-conferir").addEventListener("click", conferir);
    $("#om-pular").addEventListener("click", () => {
      rodada.fimEm -= 3000;
      $("#om-retorno").textContent = `Pulou. A anterior era ${rodada.questao.resposta}.`;
      $("#om-retorno").className = "turno-retorno";
      proxima();
    });

    cronometro = setInterval(() => {
      const restante = Math.max(0, rodada.fimEm - Date.now());
      $("#om-tempo").textContent = `${Math.ceil(restante / 1000)}s`;
      $("#om-barra").style.width = `${(restante / (DURACAO_OPEN_MAT * 1000)) * 100}%`;
      $("#om-barra").classList.toggle("urgente", restante < 15000);
      if (restante <= 0) encerrarOpenMat(rodada);
    }, 100);
    proxima();
  }

  function encerrarOpenMat(rodada) {
    pararCronometro();
    const { acertos, erros } = rodada;
    const recordeAnterior = estado.recordeOpenMat;
    const bateuRecorde = acertos > recordeAnterior;
    const ganho = acertos * PONTOS_OPEN_MAT;
    estado.pontos += ganho;
    if (bateuRecorde) estado.recordeOpenMat = acertos;
    if (acertos > 0) registrarDiaDeTreino();
    const novas = verificarConquistas();
    salvarEstado();

    const tela = criarElemento(`
      <article class="open-mat-tela">
        <section class="cartao escuro">
          <p class="rotulo-secao">Fim do open mat</p>
          <h2>${bateuRecorde ? "Novo recorde." : "Treino encerrado."}</h2>
          <div class="resumo">
            <div><b>${acertos}</b><span>acertos</span></div>
            <div><b>${erros}</b><span>erros</span></div>
            <div><b>+${ganho}</b><span>pontos</span></div>
            <div><b>${estado.recordeOpenMat}</b><span>recorde</span></div>
          </div>
          <p>${bateuRecorde ? "Esse número é seu. Agora supere." : `Faltaram ${recordeAnterior - acertos + 1} para o recorde.`}</p>
          <div class="acoes"><button type="button" class="btn grande claro" id="om-de-novo">Mais uma rodada</button></div>
        </section>
      </article>`);
    $("#om-de-novo", tela).addEventListener("click", iniciarOpenMat);
    trocarPalco(tela);
    atualizarTudo();
    novas.forEach((c) => toast(`Conquista: ${c.nome}`, c.descricao));
    if (bateuRecorde) {
      tocar("grau");
      chuvaDeFitas(80);
    }
    $("#om-de-novo").focus();
  }

  // ===========================================================================
  // Partida
  // ===========================================================================
  function continuarDeOndeParou() {
    const passo = proximoPasso();
    if (passo?.tipo === "lote") abrirLote(passo.lote.id);
    else if (passo?.tipo === "exame") abrirExame(passo.faixa.id);
    else if (openMatLiberado()) abrirOpenMat();
    else abrirInicio();
  }

  $("#som").addEventListener("click", () => {
    estado.somLigado = !estado.somLigado;
    salvarEstado();
    renderizarPainel();
  });

  $("#zerar").addEventListener("click", () => {
    if (!confirm("Apagar todo o progresso, faixas e conquistas? Isso não pode ser desfeito.")) return;
    localStorage.removeItem(CHAVE_ARMAZENAMENTO);
    location.reload();
  });

  // Exposto para conferir os geradores contra o JDK em testes.
  window.dojoGeradores = GERADORES;


  function iniciar() {
    if (estado.ultimoDia && estado.ultimoDia !== dataLocal() && estado.ultimoDia !== dataLocal(-1)) {
      estado.diasSeguidos = 0;
      salvarEstado();
    }
    abrirInicio();
  }

  iniciar();
})();

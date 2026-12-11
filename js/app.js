/* Gathi Odontologia · "backend" simulado no navegador (site demonstrativo, dados fictícios).
   Nada aqui envia dados para servidor algum: tudo fica no localStorage. */
(function () {
  "use strict";
  const KEY = "gathi_v1_";
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const store = {
    get: (k, d) => { try { const v = localStorage.getItem(KEY + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: (k, v) => localStorage.setItem(KEY + k, JSON.stringify(v)),
    del: (k) => localStorage.removeItem(KEY + k)
  };

  /* ---------- ícones (SVG inline, traço fino) ---------- */
  const P = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    star: '<path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z" fill="currentColor" stroke="none"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    chat: '<path d="M4 19.5l1.4-4A8 8 0 1 1 8.6 18.6z"/><path d="M9 10.5h6M9 13.5h4"/>',
    send: '<path d="M4 12l16-8-6 16-2.5-6.5z"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 9.5h17M8 3v4M16 3v4"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    pin: '<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/><circle cx="12" cy="10" r="2.3"/>',
    user: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c1.2-3.8 4-5.6 7.5-5.6s6.3 1.8 7.5 5.6"/>',
    grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
    out: '<path d="M14 4.5h4a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-4M10 16l-4-4 4-4M6 12h10"/>',
    bell: '<path d="M6 16.5V11a6 6 0 1 1 12 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="2.8"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2.5"/><path d="M4 7l8 6 8-6"/>',
    left: '<path d="M15 6l-6 6 6 6"/>',
    right: '<path d="M9 6l6 6-6 6"/>',
    drag: '<path d="M9 7l-5 5 5 5M15 7l5 5-5 5"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4 4"/>',
    file: '<path d="M7 3.5h7l4.5 4.5v12.5H7z"/><path d="M14 3.5V8h4.5"/>',
    download: '<path d="M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14"/>',
    spark: '<path d="M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>',
    tooth: '<path d="M8 3.8c-2.6 0-4 2-4 4.6 0 3.2 1.4 4.2 1.9 7.4.4 2.6 1 4.4 2.2 4.4 1.6 0 1.4-5 3.9-5s2.3 5 3.9 5c1.2 0 1.8-1.8 2.2-4.4.5-3.2 1.9-4.2 1.9-7.4 0-2.6-1.4-4.6-4-4.6-1.6 0-2.3.8-4 .8s-2.4-.8-4-.8z"/>',
    shield: '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z"/><path d="M8.8 12l2.2 2.2 4.2-4.4"/>',
    heart: '<path d="M12 20s-7.5-4.4-7.5-10A4.3 4.3 0 0 1 12 7.4 4.3 4.3 0 0 1 19.5 10c0 5.6-7.5 10-7.5 10z"/>'
  };
  const ic = (n, cls = "") => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ""}</svg>`;
  const stars = (n = 5) => `<span class="stars" aria-label="${n} estrelas">${ic("star").repeat(n)}</span>`;
  const gLogo = '<svg class="g" viewBox="0 0 48 48" aria-label="Google"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';

  /* ---------- formatação ---------- */
  const brl = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: v % 1 ? 2 : 0 });
  const pad = (n) => String(n).padStart(2, "0");
  const ymd = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const fromYmd = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); };
  const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  const DIAS = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  const fmtLong = (s) => { const d = fromYmd(s); return `${DIAS[d.getDay()]}, ${d.getDate()} de ${MESES[d.getMonth()]}`; };
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const initials = (n) => n.replace(/^(Dra?\.)\s*/, "").split(" ").filter(Boolean).slice(0, 2).map((p) => p[0]).join("").toUpperCase();

  /* ---------- db: dados fictícios ---------- */
  const SEED = {
    categorias: [
      { id: "estetica", nome: "Estética do sorriso", img: "img/depois-2.webp" },
      { id: "implantes", nome: "Implantes", img: "img/implante-coroa.webp" },
      { id: "ortodontia", nome: "Ortodontia invisível", img: "img/paciente-2.webp" },
      { id: "reabilitacao", nome: "Reabilitação oral", img: "img/planejamento.webp" },
      { id: "prevencao", nome: "Prevenção & check-up", img: "img/consultorio-2.webp" }
    ],
    servicos: [
      { id: "avaliacao", nome: "Avaliação com escaneamento 3D", cat: "prevencao", dur: 60, preco: 180, desc: "Consulta de 60 minutos com escaneamento intraoral, fotos clínicas e conversa sem pressa sobre o seu sorriso.", img: "img/atendimento.webp", top: true },
      { id: "profilaxia", nome: "Limpeza premium com jato de bicarbonato", cat: "prevencao", dur: 50, preco: 260, desc: "Profilaxia completa, polimento e aplicação de flúor, com orientação personalizada de higiene.", img: "img/consultorio-1.webp" },
      { id: "kids", nome: "Odontopediatria acolhedora", cat: "prevencao", dur: 45, preco: 220, desc: "Primeira consulta lúdica, prevenção de cáries e selantes em um ambiente calmo para os pequenos.", img: "img/recepcao.webp" },
      { id: "clareamento", nome: "Clareamento a laser", cat: "estetica", dur: 90, preco: 1290, desc: "Sessão em consultório com gel de alta performance e proteção gengival. Resultado visível no mesmo dia.", img: "img/depois-1.webp", top: true },
      { id: "caseiro", nome: "Clareamento caseiro supervisionado", cat: "estetica", dur: 40, preco: 790, desc: "Moldeiras sob medida e gel em concentração controlada, com acompanhamento semanal.", img: "img/paciente-2.webp" },
      { id: "lentes", nome: "Lentes de contato dental", cat: "estetica", dur: 120, preco: 1890, unidade: "por dente", desc: "Laminados ultrafinos de porcelana, desenhados digitalmente para o formato do seu rosto.", img: "img/depois-2.webp", top: true },
      { id: "facetas", nome: "Facetas em resina", cat: "estetica", dur: 120, preco: 690, unidade: "por dente", desc: "Correção de forma, cor e pequenos espaços com resina de alta estética, sem desgaste.", img: "img/hero-sorriso.webp" },
      { id: "dsd", nome: "Design digital do sorriso", cat: "estetica", dur: 60, preco: 480, desc: "Você vê o novo sorriso em vídeo antes de começar. Planejamento feito para o seu rosto.", img: "img/login-sorriso.webp" },
      { id: "implante", nome: "Implante unitário", cat: "implantes", dur: 120, preco: 3400, desc: "Implante de titânio com coroa em zircônia, planejado por tomografia e guia cirúrgico.", img: "img/implante-coroa.webp", top: true },
      { id: "protocolo", nome: "Protocolo com carga imediata", cat: "implantes", dur: 240, preco: 24900, unidade: "por arcada", desc: "Arcada fixa sobre 4 a 6 implantes. Você sai com dentes provisórios no mesmo dia.", img: "img/implante-modelo.webp" },
      { id: "enxerto", nome: "Enxerto ósseo", cat: "implantes", dur: 90, preco: 1800, desc: "Reconstrução de volume ósseo para viabilizar implantes com segurança e estética.", img: "img/consultorio-3.webp" },
      { id: "alinhadores", nome: "Alinhadores invisíveis", cat: "ortodontia", dur: 60, preco: 8900, desc: "Placas transparentes trocadas a cada 10 dias, com simulação 3D do resultado final.", img: "img/paciente-1.webp", top: true },
      { id: "autoligado", nome: "Aparelho estético autoligado", cat: "ortodontia", dur: 60, preco: 4200, desc: "Braquetes cerâmicos discretos, menos atrito e consultas de manutenção mais rápidas.", img: "img/planejamento.webp" },
      { id: "coroa", nome: "Coroa em zircônia", cat: "reabilitacao", dur: 90, preco: 2300, desc: "Coroa monolítica de alta resistência e translucidez natural, fresada em fluxo digital.", img: "img/implante-coroa.webp" },
      { id: "canal", nome: "Tratamento de canal com microscópio", cat: "reabilitacao", dur: 120, preco: 1150, desc: "Endodontia com magnificação e localizador apical. Mais precisão, menos sessões.", img: "img/consultorio-2.webp" },
      { id: "bruxismo", nome: "Placa e toxina para bruxismo", cat: "reabilitacao", dur: 45, preco: 1100, desc: "Placa miorrelaxante sob medida e aplicação de toxina botulínica para alívio da tensão.", img: "img/atendimento.webp" }
    ],
    profissionais: [
      { id: "marina", nome: "Dra. Marina Albuquerque", esp: "Implantodontia", cro: "CRO-MG 00000 (fictício)", cats: ["implantes", "reabilitacao", "prevencao"], bio: "Especialista em implantes e cirurgia guiada. Coordena o núcleo de reabilitação." },
      { id: "rafael", nome: "Dr. Rafael Teixeira", esp: "Prótese & Estética", cro: "CRO-MG 00000 (fictício)", cats: ["estetica", "reabilitacao", "implantes"], bio: "Desenha lentes e coroas no fluxo digital, do escaneamento à fresagem." },
      { id: "camila", nome: "Dra. Camila Rezende", esp: "Ortodontia", cro: "CRO-MG 00000 (fictício)", cats: ["ortodontia", "prevencao", "estetica"], bio: "Alinhadores invisíveis e ortodontia para adultos que querem discrição." },
      { id: "beatriz", nome: "Dra. Beatriz Nogueira", esp: "Clínica geral & Prevenção", cro: "CRO-MG 00000 (fictício)", cats: ["prevencao", "estetica", "reabilitacao"], bio: "Cuida do check-up, da limpeza premium e do primeiro acolhimento de cada paciente." }
    ],
    depoimentos: [
      { nome: "Luciana Ferreira", quando: "há 1 semana", guia: "Local Guide · 38 avaliações", cat: "estetica", cor: "#7B5EA7", txt: "Fiz lentes de contato com o Dr. Rafael e estou apaixonada. Ele me mostrou o resultado no computador antes de começar e ficou exatamente igual. Clínica linda, silenciosa, cheirosa. Atendimento impecável do começo ao fim.", resp: true },
      { nome: "Marcos Vinícius Prado", quando: "há 2 semanas", guia: "12 avaliações", cat: "implantes", cor: "#1E88E5", txt: "Tinha pavor de dentista. Coloquei dois implantes com a Dra. Marina e não senti absolutamente nada. Me explicaram cada etapa e mandaram mensagem no dia seguinte para saber como eu estava." },
      { nome: "Ana Paula Siqueira", quando: "há 3 semanas", guia: "Local Guide · 104 avaliações", cat: "ortodontia", cor: "#00897B", txt: "Estou no oitavo mês de alinhadores com a Dra. Camila. Ninguém percebe que estou usando. O app de acompanhamento e os lembretes ajudam muito." },
      { nome: "Rodrigo Mendes", quando: "há 1 mês", guia: "7 avaliações", cat: "prevencao", cor: "#F4511E", txt: "Pontualidade britânica. Cheguei 5 minutos antes e fui atendido na hora. Limpeza muito caprichada e sem pressa." },
      { nome: "Patrícia Gomes Lacerda", quando: "há 1 mês", guia: "Local Guide · 56 avaliações", cat: "implantes", cor: "#6D4C41", txt: "Fiz protocolo superior com carga imediata. Entrei de manhã e saí à tarde com dentes fixos. Minha vida mudou. Equipe extremamente humana e um café maravilhoso na recepção.", resp: true },
      { nome: "Fernanda Rocha", quando: "há 2 meses", guia: "21 avaliações", cat: "estetica", cor: "#D81B60", txt: "Clareamento a laser perfeito, sem sensibilidade nenhuma. Já indiquei para minha mãe e minhas duas irmãs." },
      { nome: "Gustavo Henrique Alves", quando: "há 2 meses", guia: "4 avaliações", cat: "reabilitacao", cor: "#3949AB", txt: "Canal com microscópio em uma sessão só. A Dra. Marina é muito cuidadosa. Recomendo de olhos fechados." },
      { nome: "Juliana Martins", quando: "há 3 meses", guia: "Local Guide · 77 avaliações", cat: "estetica", cor: "#8E24AA", txt: "O ambiente parece um hotel boutique. Música baixa, luz bonita, tudo muito limpo. E o resultado das facetas ficou super natural." },
      { nome: "Cláudio Borges", quando: "há 3 meses", guia: "15 avaliações", cat: "implantes", cor: "#43A047", txt: "Orçamento transparente, sem surpresas. Parcelaram tudo e ainda me deram um plano de manutenção." },
      { nome: "Renata Duarte", quando: "há 4 meses", guia: "9 avaliações", cat: "prevencao", cor: "#00ACC1", txt: "Levei meu filho de 6 anos e ele saiu pedindo para voltar. A Dra. Beatriz tem um jeito incrível com crianças.", resp: true },
      { nome: "Thiago Carvalho", quando: "há 5 meses", guia: "Local Guide · 31 avaliações", cat: "ortodontia", cor: "#5E35B1", txt: "Fiz o design do sorriso e depois alinhadores. Atendimento de outro nível em Uberlândia." },
      { nome: "Mariana Lopes", quando: "há 6 meses", guia: "18 avaliações", cat: "estetica", cor: "#C0CA33", txt: "Cinco estrelas é pouco. Todo detalhe é pensado: lembrete no celular, toalha quentinha, explicação clara de cada passo." }
    ],
    clientes: [
      { nome: "Helena Castro", tel: "(34) 9 0000-1001", ultimo: "2026-11-28", trat: "Lentes de contato" },
      { nome: "Paulo Ribeiro", tel: "(34) 9 0000-1002", ultimo: "2026-11-30", trat: "Implante unitário" },
      { nome: "Sofia Andrade", tel: "(34) 9 0000-1003", ultimo: "2026-12-02", trat: "Alinhadores" },
      { nome: "Eduardo Moraes", tel: "(34) 9 0000-1004", ultimo: "2026-12-05", trat: "Clareamento" }
    ]
  };

  const db = {
    get categorias() { return SEED.categorias; },
    get servicos() { return SEED.servicos; },
    get profissionais() { return SEED.profissionais; },
    get depoimentos() { return SEED.depoimentos; },
    get clientes() { return SEED.clientes; },
    servico: (id) => SEED.servicos.find((s) => s.id === id),
    profissional: (id) => SEED.profissionais.find((p) => p.id === id),
    categoria: (id) => SEED.categorias.find((c) => c.id === id),
    agendamentos() { return store.get("agendamentos", []); },
    salvarAgendamento(a) { const l = db.agendamentos(); l.push(a); store.set("agendamentos", l); return a; },
    orcamentos() { return store.get("orcamentos", []); },
    salvarOrcamento(o) { const l = db.orcamentos(); l.unshift(o); store.set("orcamentos", l.slice(0, 5)); return o; },
    /* agenda do dia do empresário (fictícia, gerada a partir da data de hoje) */
    agendaDoDia() {
      const base = [
        ["08:00", "Helena Castro", "Lentes de contato · prova", "marina", "g", "Concluída"],
        ["09:30", "Paulo Ribeiro", "Implante unitário · cirurgia guiada", "marina", "g", "Concluída"],
        ["11:00", "Sofia Andrade", "Alinhadores · troca de placas", "camila", "n", "Em atendimento"],
        ["13:30", "Eduardo Moraes", "Clareamento a laser", "rafael", "y", "Confirmada"],
        ["14:30", "Isabela Freitas", "Avaliação com escaneamento 3D", "beatriz", "y", "Confirmada"],
        ["16:00", "Carlos Augusto Lima", "Protocolo · moldagem digital", "rafael", "", "Aguardando"],
        ["17:30", "Larissa Pimenta", "Limpeza premium", "beatriz", "y", "Confirmada"]
      ].map(([hora, paciente, servico, pro, st, status]) => ({ hora, paciente, servico, pro, st, status }));
      const hoje = ymd(new Date());
      db.agendamentos().filter((a) => a.data === hoje).forEach((a) => base.push({ hora: a.hora, paciente: a.nome, servico: db.servico(a.servico)?.nome || "", pro: a.pro, st: "y", status: "Novo · site" }));
      return base.sort((a, b) => a.hora.localeCompare(b.hora));
    }
  };

  /* ---------- auth ---------- */
  const auth = {
    user() { return store.get("user", null); },
    login({ nome, email }) { const u = { nome: nome.trim(), email: email.trim().toLowerCase(), desde: new Date().toISOString() }; store.set("user", u); return u; },
    logout() { store.del("user"); location.href = "login.html"; },
    guard() {
      const qs = new URLSearchParams(location.search);
      if (qs.get("demo") === "1" && !auth.user()) auth.login({ nome: "Carolina Mendes", email: "carolina@exemplo.com" });
      const isLogin = /login\.html$/.test(location.pathname);
      if (!auth.user() && !isLogin) {
        const back = location.pathname.split("/").pop() + location.search;
        location.replace("login.html?voltar=" + encodeURIComponent(back || "index.html"));
        return false;
      }
      return true;
    }
  };

  /* ---------- agenda ---------- */
  const HORARIOS_SEMANA = ["08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "13:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30", "18:00", "18:30"];
  const HORARIOS_SAB = ["08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30"];
  const hash = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
  const agenda = {
    horarios(dataStr, proId) {
      const d = fromYmd(dataStr);
      const dow = d.getDay();
      if (dow === 0) return [];
      const lista = dow === 6 ? HORARIOS_SAB : HORARIOS_SEMANA;
      const ocupados = new Set(db.agendamentos().filter((a) => a.data === dataStr && a.pro === proId).map((a) => a.hora));
      const hoje = new Date();
      return lista.map((h) => {
        const busy = hash(dataStr + proId + h) % 100 < 38 || ocupados.has(h);
        const [hh, mm] = h.split(":").map(Number);
        const passado = ymd(hoje) === dataStr && (hh * 60 + mm) <= hoje.getHours() * 60 + hoje.getMinutes() + 60;
        return { hora: h, livre: !busy && !passado };
      });
    },
    diaDisponivel(dataStr, proId) {
      const d = fromYmd(dataStr); const h = new Date(); h.setHours(0, 0, 0, 0);
      if (d < h || d.getDay() === 0) return 0;
      const max = new Date(h); max.setDate(max.getDate() + 75);
      if (d > max) return 0;
      if (hash(dataStr + "fechado") % 100 < 6) return 0;
      return agenda.horarios(dataStr, proId).filter((x) => x.livre).length;
    },
    criar({ servico, pro, data, hora, nome, email, tel, obs }) {
      const s = db.servico(servico);
      const a = { id: "GT-" + Date.now().toString(36).toUpperCase().slice(-6), servico, pro, data, hora, dur: s ? s.dur : 60, nome, email, tel, obs: obs || "", criadoEm: new Date().toISOString() };
      db.salvarAgendamento(a);
      const notas = store.get("notificacoes", []);
      notas.unshift({ t: "Novo agendamento pelo site", d: `${nome} · ${s ? s.nome : ""} · ${fmtLong(data)} às ${hora}`, quando: "agora", novo: true });
      store.set("notificacoes", notas.slice(0, 8));
      return a;
    },
    fim(a) { const [hh, mm] = a.hora.split(":").map(Number); const t = hh * 60 + mm + (a.dur || 60); return `${pad(Math.floor(t / 60))}:${pad(t % 60)}`; },
    googleUrl(a) {
      const s = db.servico(a.servico); const p = db.profissional(a.pro);
      const d = a.data.replace(/-/g, "");
      const ini = d + "T" + a.hora.replace(":", "") + "00";
      const fim = d + "T" + agenda.fim(a).replace(":", "") + "00";
      const params = new URLSearchParams({
        action: "TEMPLATE",
        text: `${s ? s.nome : "Consulta"} · Gathi Odontologia`,
        dates: `${ini}/${fim}`,
        details: `Consulta com ${p ? p.nome : "equipe Gathi"}.\nCódigo: ${a.id}\nChegue com 10 minutos de antecedência.\n\n(Site demonstrativo · agendamento fictício)`,
        location: "Gathi Odontologia, Uberlândia - MG",
        ctz: "America/Sao_Paulo"
      });
      return "https://calendar.google.com/calendar/render?" + params.toString();
    },
    ics(a) {
      const s = db.servico(a.servico); const p = db.profissional(a.pro);
      const d = a.data.replace(/-/g, "");
      const now = new Date(); const stamp = now.getUTCFullYear() + pad(now.getUTCMonth() + 1) + pad(now.getUTCDate()) + "T" + pad(now.getUTCHours()) + pad(now.getUTCMinutes()) + "00Z";
      const txt = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Gathi Odontologia//Demo//PT-BR", "CALSCALE:GREGORIAN", "BEGIN:VEVENT",
        `UID:${a.id}@gathi-demo`, `DTSTAMP:${stamp}`,
        `DTSTART;TZID=America/Sao_Paulo:${d}T${a.hora.replace(":", "")}00`,
        `DTEND;TZID=America/Sao_Paulo:${d}T${agenda.fim(a).replace(":", "")}00`,
        `SUMMARY:${s ? s.nome : "Consulta"} · Gathi Odontologia`,
        `DESCRIPTION:Consulta com ${p ? p.nome : "equipe Gathi"}. Código ${a.id}. (Site demonstrativo)`,
        "LOCATION:Gathi Odontologia\\, Uberlândia - MG",
        "BEGIN:VALARM", "TRIGGER:-PT2H", "ACTION:DISPLAY", "DESCRIPTION:Lembrete da consulta", "END:VALARM",
        "END:VEVENT", "END:VCALENDAR"].join("\r\n");
      const url = URL.createObjectURL(new Blob([txt], { type: "text/calendar;charset=utf-8" }));
      const el = document.createElement("a"); el.href = url; el.download = `gathi-consulta-${a.data}.ics`; document.body.appendChild(el); el.click(); el.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    }
  };

  /* ---------- notify ---------- */
  const notify = (msg, icon = "check") => {
    let box = $(".toasts"); if (!box) { box = document.createElement("div"); box.className = "toasts"; box.setAttribute("aria-live", "polite"); document.body.appendChild(box); }
    const t = document.createElement("div"); t.className = "toast"; t.innerHTML = ic(icon) + `<span>${msg}</span>`;
    box.appendChild(t);
    setTimeout(() => { t.classList.add("out"); setTimeout(() => t.remove(), 450); }, 3400);
  };

  /* ---------- modal ---------- */
  const modal = {
    open(html, { wide = false, raw = false } = {}) {
      modal.close(true);
      const m = document.createElement("div"); m.className = "modal"; m.setAttribute("role", "dialog"); m.setAttribute("aria-modal", "true");
      m.innerHTML = `<div class="modal-box" style="${wide ? "width:min(760px,100%)" : ""}"><button class="modal-x" aria-label="Fechar">${ic("x")}</button>${raw ? html : `<div class="modal-body">${html}</div>`}</div>`;
      document.body.appendChild(m);
      requestAnimationFrame(() => m.classList.add("open"));
      m.addEventListener("click", (e) => { if (e.target === m || e.target.closest(".modal-x") || e.target.closest("[data-close]")) modal.close(); });
      return m;
    },
    close(now) { $$(".modal").forEach((m) => { m.classList.remove("open"); now ? m.remove() : setTimeout(() => m.remove(), 400); }); }
  };
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") { modal.close(); $(".mnav")?.classList.remove("open"); } });

  /* ---------- conversa simulada (WhatsApp) ---------- */
  const hhmm = () => { const d = new Date(); return pad(d.getHours()) + ":" + pad(d.getMinutes()); };
  const RESPOSTAS = [
    [/pre[çc]o|valor|quanto|or[çc]amento/i, "Os valores dependem do planejamento, mas você pode fazer uma simulação de implantes no site e ver os preços de referência na página de tratamentos. A avaliação com escaneamento 3D custa R$ 180 e é abatida do tratamento. 😊"],
    [/hor[áa]rio|agendar|marcar|consulta|vaga/i, "Temos horários esta semana! Você pode escolher o dia e o profissional direto na página Agenda e já adicionar ao seu Google Agenda."],
    [/implante|protocolo|dente/i, "Nossa equipe de implantes é coordenada pela Dra. Marina. Fazemos planejamento por tomografia e, em muitos casos, carga imediata."],
    [/endere[çc]o|onde|local/i, "Estamos em Uberlândia/MG. O endereço completo e o mapa ficam na página Contato (neste site demonstrativo o endereço é ilustrativo)."]
  ];
  function abrirChat() {
    const m = modal.open(`
      <div class="chat-head"><img src="img/logo-marca.png" alt=""><div><b>Gathi Odontologia</b><small>online · responde em minutos</small></div><span class="chat-sim">Conversa simulada</span></div>
      <div class="chat-body" id="chatBody"></div>
      <div class="chat-quick">${["Quero agendar", "Quanto custa um implante?", "Qual o horário?"].map((q) => `<button type="button">${q}</button>`).join("")}</div>
      <form class="chat-in" id="chatForm"><input placeholder="Escreva uma mensagem…" aria-label="Mensagem" autocomplete="off"><button aria-label="Enviar">${ic("send")}</button></form>`, { raw: true });
    const body = $("#chatBody", m);
    const add = (txt, who) => { const d = document.createElement("div"); d.className = "msg " + who; d.innerHTML = `${esc(txt)}<time>${hhmm()}</time>`; body.appendChild(d); body.scrollTop = body.scrollHeight; };
    const responder = (txt) => {
      const t = document.createElement("div"); t.className = "typing"; t.innerHTML = "<i></i><i></i><i></i>"; body.appendChild(t); body.scrollTop = body.scrollHeight;
      const r = (RESPOSTAS.find(([re]) => re.test(txt)) || [0, "Recebemos sua mensagem! Esta é uma conversa de demonstração: no site real, nossa recepção responderia por aqui em poucos minutos."])[1];
      setTimeout(() => { t.remove(); add(r, "in"); }, 1100);
    };
    const u = auth.user();
    setTimeout(() => add(`Olá${u ? ", " + u.nome.split(" ")[0] : ""}! Aqui é a Júlia, da recepção da Gathi. Como posso ajudar?`, "in"), 300);
    const enviar = (txt) => { if (!txt.trim()) return; add(txt, "out"); responder(txt); };
    $("#chatForm", m).addEventListener("submit", (e) => { e.preventDefault(); const i = $("input", e.target); enviar(i.value); i.value = ""; });
    $$(".chat-quick button", m).forEach((b) => b.addEventListener("click", () => enviar(b.textContent)));
  }

  /* ---------- layout comum ---------- */
  const NAV = [
    ["index.html", "Início"], ["servicos.html", "Experiência"], ["tratamentos.html", "Tratamentos"], ["implantes.html", "Implantes"],
    ["sobre.html", "A clínica"], ["depoimentos.html", "Avaliações"], ["contato.html", "Contato"]
  ];
  function chrome() {
    const page = document.body.dataset.page || "";
    const u = auth.user();
    const hdr = document.createElement("header"); hdr.className = "hdr";
    hdr.innerHTML = `<div class="wrap hdr-in">
      <a class="brand" href="index.html" aria-label="Gathi Odontologia, início"><img class="mark" src="img/logo-marca.png" alt=""><img class="name" src="img/logo-nome.png" alt="Gathi Odontologia"></a>
      <nav class="nav" aria-label="Principal">${NAV.map(([h, t]) => `<a href="${h}" class="${page === h ? "on" : ""}">${t}</a>`).join("")}</nav>
      <div class="hdr-act">
        <a href="agenda.html" class="btn btn-ink btn-sm btn-ag">Agendar ${ic("arrow")}</a>
        ${u ? `<div class="user-chip"><button class="avatar" aria-label="Menu da conta" aria-expanded="false">${esc(initials(u.nome))}</button>
          <div class="menu"><div class="who"><b>${esc(u.nome)}</b><small>${esc(u.email)}</small></div>
          <a href="painel.html">${ic("grid")} Meu painel</a><a href="painel.html#empresario">${ic("bell")} Visão do empresário</a><a href="agenda.html">${ic("cal")} Agendar consulta</a><button type="button" data-logout>${ic("out")} Sair</button></div></div>` : ""}
        <button class="burger" aria-label="Abrir menu"><span></span></button>
      </div></div>`;
    document.body.prepend(hdr);

    const mn = document.createElement("div"); mn.className = "mnav"; mn.setAttribute("aria-hidden", "true");
    mn.innerHTML = `<div class="mnav-top"><img src="img/logo-nome-claro.png" alt="Gathi Odontologia"><button class="x" aria-label="Fechar menu">${ic("x")}</button></div>
      <nav>${NAV.concat([["agenda.html", "Agenda"], ["painel.html", "Painel"]]).map(([h, t], i) => `<a href="${h}">${t}<small>0${i + 1}</small></a>`).join("")}</nav>
      <div class="foot"><a href="agenda.html" class="btn btn-gold btn-sm">Agendar ${ic("arrow")}</a><button class="btn btn-line btn-sm" data-logout style="border-color:rgba(247,244,239,.3);color:#F7F4EF">Sair</button></div>`;
    document.body.appendChild(mn);
    $(".burger", hdr).addEventListener("click", () => { mn.classList.add("open"); mn.setAttribute("aria-hidden", "false"); });
    $(".x", mn).addEventListener("click", () => { mn.classList.remove("open"); mn.setAttribute("aria-hidden", "true"); });

    const chip = $(".user-chip", hdr);
    if (chip) {
      $(".avatar", chip).addEventListener("click", (e) => { e.stopPropagation(); chip.classList.toggle("open"); });
      document.addEventListener("click", (e) => { if (!chip.contains(e.target)) chip.classList.remove("open"); });
    }
    $$("[data-logout]").forEach((b) => b.addEventListener("click", () => auth.logout()));
    addEventListener("scroll", () => hdr.classList.toggle("scrolled", scrollY > 10), { passive: true });

    if (!document.body.hasAttribute("data-nofooter")) {
      const f = document.createElement("footer"); f.className = "ftr";
      f.innerHTML = `<div class="wrap"><div class="ftr-grid">
        <div><img class="logo-w" src="img/logo-nome-claro.png" alt="Gathi Odontologia"><p style="max-width:34ch">Odontologia boutique em Uberlândia. Nota 5,0 no Google com 697 avaliações, conquistadas um sorriso de cada vez.</p></div>
        <div><h4>Clínica</h4><a href="servicos.html">Experiência</a><a href="sobre.html">Equipe e estrutura</a><a href="depoimentos.html">Avaliações</a><a href="contato.html">Contato</a></div>
        <div><h4>Tratamentos</h4><a href="tratamentos.html?cat=estetica">Estética do sorriso</a><a href="implantes.html">Implantes</a><a href="tratamentos.html?cat=ortodontia">Alinhadores</a><a href="tratamentos.html?cat=prevencao">Check-up</a></div>
        <div><h4>Atendimento</h4><a href="agenda.html">Agendar consulta</a><a href="painel.html">Área do paciente</a><a href="#" data-chat>Conversar pelo WhatsApp</a><span style="display:block;padding-top:6px;font-size:.86rem">Seg a sex · 8h às 19h<br>Sábado · 8h às 12h</span></div>
      </div><div class="ftr-bot"><span>© ${new Date().getFullYear()} Gathi Odontologia · Uberlândia, MG</span><span class="demo-note">Site demonstrativo · dados fictícios</span></div></div>`;
      document.body.appendChild(f);
      const fab = document.createElement("button"); fab.className = "wa-fab"; fab.setAttribute("data-chat", "");
      fab.innerHTML = `<span class="dot"></span>${ic("chat")}<span class="t">Fale com a recepção</span>`;
      document.body.appendChild(fab);
    }
    document.addEventListener("click", (e) => { const c = e.target.closest("[data-chat]"); if (c) { e.preventDefault(); abrirChat(); } });
  }

  /* ---------- animações ---------- */
  function reveal() {
    const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    $$(".rv, .split-line").forEach((el) => io.observe(el));
    // contadores
    const co = new IntersectionObserver((ents) => ents.forEach((en) => {
      if (!en.isIntersecting) return; co.unobserve(en.target);
      const el = en.target; const to = parseFloat(el.dataset.count); const dec = (el.dataset.count.split(".")[1] || "").length; const t0 = performance.now();
      const step = (t) => { const k = Math.min(1, (t - t0) / 1600); const e = 1 - Math.pow(1 - k, 3); el.textContent = (to * e).toLocaleString("pt-BR", { minimumFractionDigits: dec, maximumFractionDigits: dec }); if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { threshold: 0.5 });
    $$("[data-count]").forEach((el) => co.observe(el));
    requestAnimationFrame(() => document.body.classList.add("loaded"));
  }

  /* ---------- componentes ---------- */
  function beforeAfter(el) {
    if (!el) return;
    const set = (x) => { const r = el.getBoundingClientRect(); const p = Math.max(2, Math.min(98, ((x - r.left) / r.width) * 100)); el.style.setProperty("--p", p + "%"); };
    let drag = false;
    el.addEventListener("pointerdown", (e) => { drag = true; el.setPointerCapture(e.pointerId); set(e.clientX); });
    el.addEventListener("pointermove", (e) => { if (drag) set(e.clientX); });
    el.addEventListener("pointerup", () => (drag = false));
    el.addEventListener("pointercancel", () => (drag = false));
    el.tabIndex = 0; el.setAttribute("role", "slider"); el.setAttribute("aria-label", "Comparar antes e depois");
    el.addEventListener("keydown", (e) => { const cur = parseFloat(getComputedStyle(el).getPropertyValue("--p")) || 50; if (e.key === "ArrowLeft") el.style.setProperty("--p", Math.max(2, cur - 4) + "%"); if (e.key === "ArrowRight") el.style.setProperty("--p", Math.min(98, cur + 4) + "%"); });
    // dica de movimento ao aparecer
    const io = new IntersectionObserver(([en]) => { if (!en.isIntersecting) return; io.disconnect(); let t0 = null; const anim = (t) => { t0 = t0 || t; const k = (t - t0) / 1400; if (k > 1 || drag) return el.style.setProperty("--p", drag ? getComputedStyle(el).getPropertyValue("--p") : "50%"); el.style.setProperty("--p", 50 + Math.sin(k * Math.PI * 2) * 18 + "%"); requestAnimationFrame(anim); }; requestAnimationFrame(anim); }, { threshold: 0.6 });
    io.observe(el);
  }

  function reviewCard(r) {
    return `<article class="rev rv"><div class="rev-top"><span class="av" style="background:${r.cor}">${r.nome[0]}</span><div><b>${esc(r.nome)}</b><small>${esc(r.guia)}</small></div>${gLogo}</div>
      <div class="meta">${stars(5)}<span>${r.quando}</span></div><p>${esc(r.txt)}</p>
      ${r.resp ? `<div class="resp"><b>Resposta do proprietário</b>Que alegria ler isso! Obrigado pela confiança, esperamos você na próxima revisão. 💛</div>` : ""}
      <span class="tagc">${esc(db.categoria(r.cat)?.nome || "")}</span></article>`;
  }

  function googleHead() {
    const dist = [[5, 99.4], [4, 0.6], [3, 0], [2, 0], [1, 0]];
    return `<div class="g-head rv">${gLogo.replace('class="g"', 'class="g-logo"')}
      <div class="g-score"><b>5,0</b><div>${stars(5)}<div class="muted" style="font-size:.82rem">697 avaliações no Google</div></div></div>
      <div class="g-bars">${dist.map(([n, p]) => `<div><span>${n}</span><i><em style="width:${p}%"></em></i></div>`).join("")}</div>
      <a class="btn btn-line btn-sm" href="depoimentos.html">Ver mural ${ic("arrow")}</a></div>`;
  }

  /* ---------- exporta ---------- */
  window.Gathi = { $, $$, store, ic, stars, gLogo, brl, pad, ymd, fromYmd, fmtLong, MESES, DIAS, esc, initials, db, auth, agenda, notify, modal, abrirChat, beforeAfter, reviewCard, googleHead, reveal };

  /* ---------- boot ---------- */
  const isLogin = /login\.html$/.test(location.pathname);
  if (!isLogin && !auth.guard()) return;
  document.addEventListener("DOMContentLoaded", () => {
    if (!isLogin) chrome();
    if (typeof window.pageInit === "function") window.pageInit(window.Gathi);
    reveal();
  });
})();

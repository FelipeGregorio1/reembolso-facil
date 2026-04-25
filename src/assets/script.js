/* ============================================================
   DADOS INICIAIS — vazios (sem seed)
   ============================================================ */
const SEED = {
  funcionarios:  [],
  categorias:    [],
  departamentos: [],
  solicitacoes:  [],
  aprovacoes:    [],
  historico:     [],
  pagamentos:    []
};

/* ============================================================
   STORAGE HELPERS
   ============================================================ */
function getData(key) {
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : null;
}
function setData(key, val) {
  localStorage.setItem(key, JSON.stringify(val));
}
function initStore() {
  // Limpa dados de versões anteriores e inicializa vazio
  if (!getData("rf_init_v2")) {
    Object.keys(localStorage)
      .filter(k => k.startsWith("rf_"))
      .forEach(k => localStorage.removeItem(k));
    Object.entries(SEED).forEach(([k, v]) => setData("rf_" + k, v));
    setData("rf_init_v2", true);
  }
}
function getStore(key) {
  return getData("rf_" + key) || [];
}
function setStore(key, val) {
  setData("rf_" + key, val);
}
function nextId(arr) {
  return arr.length > 0 ? Math.max(...arr.map(i => i.id)) + 1 : 1;
}

/* ============================================================
   LOGOUT
   ============================================================ */
/* ============================================================
   MENU HAMBÚRGUER — responsividade mobile
   ============================================================ */
function toggleMenu() {
  const center  = document.querySelector(".navbar-center");
  const right   = document.querySelector(".navbar-right");
  const toggle  = document.getElementById("navToggle");
  if (!center) return;
  const isOpen  = center.classList.toggle("menu-open");
  if (right)  right.classList.toggle("menu-open", isOpen);
  if (toggle) toggle.setAttribute("aria-expanded", isOpen);
}

// Fechar menu ao clicar fora
document.addEventListener("click", function(e) {
  const center = document.querySelector(".navbar-center");
  const right  = document.querySelector(".navbar-right");
  const toggle = document.getElementById("navToggle");
  if (!center || !center.classList.contains("menu-open")) return;
  if (!e.target.closest(".navbar-center") && !e.target.closest("#navToggle")) {
    center.classList.remove("menu-open");
    if (right)  right.classList.remove("menu-open");
    if (toggle) toggle.setAttribute("aria-expanded", false);
  }
});

// Fechar menu ao redimensionar para desktop
window.addEventListener("resize", function() {
  if (window.innerWidth > 600) {
    const center = document.querySelector(".navbar-center");
    const right  = document.querySelector(".navbar-right");
    const toggle = document.getElementById("navToggle");
    if (center) center.classList.remove("menu-open");
    if (right)  right.classList.remove("menu-open");
    if (toggle) toggle.setAttribute("aria-expanded", false);
  }
});

function logout() {
  localStorage.removeItem("rf_usuario");
  window.location.href = "login.php";
}

/* ============================================================
   LOGIN
   ============================================================ */
function initLogin() {
  const SENHA_APROVADOR = "admin123";
  const SENHA_MIN_FUNCIONARIO = 6;

  const boxes = document.querySelectorAll(".box[data-tipo]");
  let tipoSelecionado = "";

  boxes.forEach(box => {
    box.addEventListener("click", () => {
      boxes.forEach(b => b.classList.remove("selected"));
      box.classList.add("selected");
      tipoSelecionado = box.dataset.tipo;
      // Limpa erro de senha ao trocar perfil
      mostrarErroSenha("");
      const senhaInput = document.getElementById("inputSenha");
      if (senhaInput) senhaInput.classList.remove("input-invalid");
    });
  });

  // Toggle mostrar/ocultar senha
  const toggleBtn = document.getElementById("toggleSenha");
  const senhaInput = document.getElementById("inputSenha");
  if (toggleBtn && senhaInput) {
    toggleBtn.addEventListener("click", () => {
      const visivel = senhaInput.type === "text";
      senhaInput.type = visivel ? "password" : "text";
      toggleBtn.innerHTML = visivel
        ? `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`
        : `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`;
    });
  }

  // Permitir Enter no campo de senha
  if (senhaInput) {
    senhaInput.addEventListener("keydown", e => {
      if (e.key === "Enter") document.getElementById("btnAcessar").click();
    });
  }
  const nomeInput = document.getElementById("inputNome");
  if (nomeInput) {
    nomeInput.addEventListener("keydown", e => {
      if (e.key === "Enter") senhaInput && senhaInput.focus();
    });
  }

  function mostrarErroSenha(msg) {
    const el = document.getElementById("erroSenha");
    if (el) el.textContent = msg;
  }

  const btn = document.getElementById("btnAcessar");
  if (btn) {
    btn.addEventListener("click", () => {
      const nome  = document.getElementById("inputNome").value.trim();
      const senha = document.getElementById("inputSenha")
                    ? document.getElementById("inputSenha").value
                    : "";

      // Limpa estado anterior
      mostrarErroSenha("");
      if (senhaInput) senhaInput.classList.remove("input-invalid");

      if (!nome) { alert("Por favor, informe seu nome."); return; }
      if (!tipoSelecionado) { alert("Por favor, selecione seu tipo de acesso."); return; }

      // Validação de senha
      if (tipoSelecionado === "aprovador") {
        if (senha !== SENHA_APROVADOR) {
          mostrarErroSenha("Senha incorreta para o perfil Aprovador.");
          if (senhaInput) senhaInput.classList.add("input-invalid");
          return;
        }
      } else {
        if (senha.length < SENHA_MIN_FUNCIONARIO) {
          mostrarErroSenha(`A senha deve ter pelo menos ${SENHA_MIN_FUNCIONARIO} caracteres.`);
          if (senhaInput) senhaInput.classList.add("input-invalid");
          return;
        }
      }

      setData("rf_usuario", { nome, tipo: tipoSelecionado });
      if (tipoSelecionado === "funcionario") {
        window.location.href = "home-funcionario.php";
      } else {
        window.location.href = "home.php";
      }
    });
  }
}

/* ============================================================
   NAVBAR — preenche nome/tipo do usuário logado
   ============================================================ */
function preencherNavbar() {
  const usuario = getData("rf_usuario");
  if (!usuario) return;
  const nomeEl = document.querySelector(".user-info strong");
  const tipoEl = document.querySelector(".user-info small");
  if (nomeEl) nomeEl.textContent = usuario.nome.split(" ")[0];
  if (tipoEl) tipoEl.textContent = usuario.tipo === "aprovador" ? "Aprovador" : "Funcionário";
}

/* ============================================================
   MODAIS GENÉRICOS
   ============================================================ */
function abrirModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.add("active");
}
function fecharModal(id) {
  const m = document.getElementById(id);
  if (m) m.classList.remove("active");
}
window.addEventListener("click", (e) => {
  document.querySelectorAll(".modal-overlay").forEach((m) => {
    if (e.target === m) m.classList.remove("active");
  });
});

/* ============================================================
   MODAL DETALHES — SOLICITAÇÕES
   ============================================================ */
function abrirDetalhes(id) {
  const solic = getStore("solicitacoes").find(s => s.id === id);
  if (!solic) return;
  const m = document.getElementById("modalDetalhes");
  m.querySelector(".modal-header h3").textContent = `Detalhes da Solicitação #${solic.id}`;
  const labels = { aprovado: "Aprovada", pendente: "Pendente", rejeitado: "Rejeitada", pago: "Pago" };
  m.querySelector(".modal-body").innerHTML = `
    <p><strong>Funcionário:</strong> ${solic.funcionario}</p>
    <p><strong>Categoria:</strong> ${solic.categoria}</p>
    <p><strong>Valor:</strong> <span style="color:#16a34a;font-weight:700;">R$ ${solic.valor.toFixed(2).replace(".", ",")}</span></p>
    <p><strong>Data:</strong> ${solic.data}</p>
    <p><strong>Descrição:</strong> ${solic.titulo}</p>
    <p><strong>Status:</strong> <span class="status ${solic.status}">${labels[solic.status] || solic.status}</span></p>
    <p><strong>Comprovante:</strong> 📎 ${solic.comprovante}</p>
  `;
  m.style.display = "flex";
}
function fecharDetalhes() {
  const m = document.getElementById("modalDetalhes");
  if (m) m.style.display = "none";
}

/* ============================================================
   INICIALIZAÇÃO POR PÁGINA
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initStore();
  preencherNavbar();

  const page = document.body.dataset.page;

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", function () {
      document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      document.querySelectorAll(".tab-content").forEach(c => c.classList.remove("active"));
      this.classList.add("active");
      const t = document.getElementById(this.dataset.tab);
      if (t) t.classList.add("active");
    });
  });

  if (page === "login")                initLogin();
  if (page === "home")                 initHome();
  if (page === "cadastros")            initCadastros();
  if (page === "solicitacoes")         initSolicitacoes();
  if (page === "aprovacoes")           initAprovacoes();
  if (page === "pagamentos")           initPagamentos();
  if (page === "home-funcionario")     initHomeFuncionario();
  if (page === "minhas-solicitacoes")  initMinhasSolicitacoes();
});

/* ============================================================
   HOME — DASHBOARD com Chart.js
   ============================================================ */
function initHome() {
  const solic = getStore("solicitacoes");
  const pags  = getStore("pagamentos");

  const total      = solic.length;
  const valorTotal = solic.reduce((a, s) => a + s.valor, 0);
  const aprovadas  = solic.filter(s => s.status === "aprovado" || s.status === "pago").length;
  const pendentes  = solic.filter(s => s.status === "pendente").length;
  const taxaAprov  = total > 0 ? Math.round((aprovadas / total) * 100) : 0;
  const ticketMed  = total > 0 ? (valorTotal / total) : 0;

  const c1 = document.querySelectorAll(".sol-resumo-card h2");
  if (c1[0]) c1[0].textContent = total;
  if (c1[1]) c1[1].textContent = total > 0 ? `R$ ${valorTotal.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}` : "R$ 0";
  if (c1[2]) c1[2].textContent = aprovadas;
  if (c1[3]) c1[3].textContent = pendentes;

  const c2 = document.querySelectorAll(".sol-destaque-card h2");
  if (c2[0]) c2[0].textContent = total > 0 ? taxaAprov + "%" : "—";
  if (c2[1]) c2[1].textContent = "—";
  if (c2[2]) c2[2].textContent = total > 0 ? `R$ ${ticketMed.toFixed(0)}` : "—";

  const hist      = getStore("historico");
  const listaAtiv = document.querySelector(".atividades");
  if (listaAtiv) {
    if (hist.length === 0) {
      listaAtiv.innerHTML = `<li style="color:#9ca3af;">Nenhuma atividade ainda.</li>`;
    } else {
      const icones = { Aprovado: "✅", Rejeitado: "❌" };
      listaAtiv.innerHTML = hist.slice(0, 8).map(h => `
        <li>${icones[h.resultado] || "📄"} ${h.resultado} — ${h.funcionario} <span style="color:#9ca3af;font-size:12px;">(${h.hora})</span></li>
      `).join("");
    }
  }

  desenharGraficos(solic, pags);
}

function desenharGraficos(solic) {
  // Gráfico de linha — por Mês
  const canvas1 = document.getElementById("graficoLinha");
  if (canvas1) {
    const mesesLabels = ["Nov", "Dez", "Jan", "Fev", "Mar", "Abr"];
    const mesesIdx    = [10, 11, 0, 1, 2, 3];
    const vals = mesesIdx.map(m =>
      solic.filter(s => {
        const parts = s.data.split("/");
        return parts.length === 3 && parseInt(parts[1]) - 1 === m;
      }).reduce((acc, s) => acc + s.valor, 0)
    );
    new Chart(canvas1, {
      type: "line",
      data: {
        labels: mesesLabels,
        datasets: [{
          label: "Valor (R$)", data: vals,
          borderColor: "#10b981", backgroundColor: "rgba(16,185,129,0.08)",
          borderWidth: 2.5, pointBackgroundColor: "#10b981", pointRadius: 4, tension: 0.4, fill: true
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, ticks: { callback: v => "R$ " + v, font: { size: 11 } }, grid: { color: "#f3f4f6" } },
          x: { ticks: { font: { size: 11 } }, grid: { display: false } }
        }
      }
    });
  }

  // Gráfico de barras — por Categoria
  const canvas2 = document.getElementById("graficoBarra");
  if (canvas2) {
    const cats   = {};
    solic.forEach(s => { cats[s.categoria] = (cats[s.categoria] || 0) + s.valor; });
    const labels = Object.keys(cats);
    const data   = Object.values(cats);
    const cores  = ["#3b82f6","#10b981","#f59e0b","#8b5cf6","#ef4444","#06b6d4"];
    const semDados = labels.length === 0;
    new Chart(canvas2, {
      type: "bar",
      data: {
        labels: semDados ? ["Sem dados"] : labels,
        datasets: [{
          label: "Valor (R$)", data: semDados ? [0] : data,
          backgroundColor: semDados ? ["#e5e7eb"] : labels.map((_, i) => cores[i % cores.length]),
          borderRadius: 6, borderSkipped: false
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
          y: { beginAtZero: true, ticks: { callback: v => "R$ " + v, font: { size: 11 } }, grid: { color: "#f3f4f6" } },
          x: { ticks: { font: { size: 10 } }, grid: { display: false } }
        }
      }
    });
  }

  // Gráfico de rosca — por Status
  const canvas3 = document.getElementById("graficoPizza");
  if (canvas3) {
    const contagem = {
      Aprovadas:  solic.filter(s => s.status === "aprovado").length,
      Pendentes:  solic.filter(s => s.status === "pendente").length,
      Rejeitadas: solic.filter(s => s.status === "rejeitado").length,
      Pagas:      solic.filter(s => s.status === "pago").length
    };
    const semDados = Object.values(contagem).every(v => v === 0);
    new Chart(canvas3, {
      type: "doughnut",
      data: {
        labels: semDados ? ["Sem dados"] : Object.keys(contagem),
        datasets: [{
          data: semDados ? [1] : Object.values(contagem),
          backgroundColor: semDados ? ["#e5e7eb"] : ["#10b981","#f59e0b","#ef4444","#3b82f6"],
          borderWidth: 2, borderColor: "#fff"
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false, cutout: "60%",
        plugins: { legend: { position: "right", labels: { font: { size: 12 }, padding: 14, usePointStyle: true } } }
      }
    });
  }
}

/* ============================================================
   CADASTROS
   ============================================================ */
function initCadastros() {
  renderFuncionarios();
  renderCategorias();
  renderDepartamentos();
  bindSearchFuncionarios();

  document.getElementById("formFuncionario").addEventListener("submit", (e) => {
    e.preventDefault();
    const nome  = document.getElementById("fNome").value.trim();
    const email = document.getElementById("fEmail").value.trim();
    const cargo = document.getElementById("fCargo").value.trim();
    const depto = document.getElementById("fDepartamento").value.trim();
    if (!nome || !email || !cargo || !depto) return;

    const lista    = getStore("funcionarios");
    const palavras = nome.split(" ");
    const iniciais = (palavras[0][0] + (palavras[1] ? palavras[1][0] : palavras[0][1])).toUpperCase();
    const cores    = ["teal","blue","cyan","green"];
    const cor      = cores[lista.length % cores.length];
    lista.push({ id: nextId(lista), nome, email, cargo, departamento: depto, iniciais, cor });
    setStore("funcionarios", lista);
    renderFuncionarios();
    e.target.reset();
    fecharModal("modalFuncionario");
  });

  document.getElementById("formCategoria").addEventListener("submit", (e) => {
    e.preventDefault();
    const nome   = document.getElementById("cNome").value.trim();
    const desc   = document.getElementById("cDescricao").value.trim();
    const limite = parseFloat(document.getElementById("cLimite").value);
    if (!nome || !desc || isNaN(limite)) return;
    const lista = getStore("categorias");
    lista.push({ id: nextId(lista), nome, descricao: desc, limite });
    setStore("categorias", lista);
    renderCategorias();
    e.target.reset();
    fecharModal("modalCategoria");
  });

  document.getElementById("formDepartamento").addEventListener("submit", (e) => {
    e.preventDefault();
    const nome   = document.getElementById("dNome").value.trim();
    const gestor = document.getElementById("dGestor").value.trim();
    if (!nome || !gestor) return;
    const lista = getStore("departamentos");
    lista.push({ id: nextId(lista), nome, gestor, funcionarios: 0 });
    setStore("departamentos", lista);
    renderDepartamentos();
    e.target.reset();
    fecharModal("modalDepartamento");
  });
}

function bindSearchFuncionarios() {
  const input = document.querySelector("#funcionarios .search-box input");
  if (!input) return;
  input.addEventListener("input", () => renderFuncionarios(input.value.toLowerCase()));
}

function renderFuncionarios(filtro = "") {
  const lista = getStore("funcionarios").filter(f =>
    f.nome.toLowerCase().includes(filtro) ||
    f.email.toLowerCase().includes(filtro) ||
    f.cargo.toLowerCase().includes(filtro) ||
    f.departamento.toLowerCase().includes(filtro)
  );
  const container = document.getElementById("listaFuncionarios");
  if (!container) return;
  if (lista.length === 0) {
    container.innerHTML = `<p style="color:#9ca3af;padding:24px 0;text-align:center;">Nenhum funcionário cadastrado ainda.</p>`;
    return;
  }
  container.innerHTML = lista.map(f => `
    <div class="employee-row">
      <div class="employee-left">
        <div class="avatar ${f.cor}">${f.iniciais}</div>
        <div class="employee-info">
          <div class="employee-title">
            <strong>${f.nome}</strong>
            <span class="status-tag success">ativo</span>
          </div>
          <small>${f.email}</small>
          <p><strong>Cargo:</strong> ${f.cargo} &nbsp;|&nbsp; <strong>Depto:</strong> ${f.departamento}</p>
        </div>
      </div>
      <div class="row-actions">
        <button class="ghost-btn" onclick="editarFuncionario(${f.id})">✏ Editar</button>
        <button class="text-danger" onclick="excluirFuncionario(${f.id})">🗑 Excluir</button>
      </div>
    </div>
  `).join("");
}

function excluirFuncionario(id) {
  if (!confirm("Deseja excluir este funcionário?")) return;
  setStore("funcionarios", getStore("funcionarios").filter(f => f.id !== id));
  renderFuncionarios();
}

function editarFuncionario(id) {
  const f = getStore("funcionarios").find(f => f.id === id);
  if (!f) return;
  document.getElementById("fNome").value         = f.nome;
  document.getElementById("fEmail").value        = f.email;
  document.getElementById("fCargo").value        = f.cargo;
  document.getElementById("fDepartamento").value = f.departamento;
  document.querySelector("#modalFuncionario h3").textContent         = "Editar Funcionário";
  document.querySelector("#formFuncionario .submit-btn").textContent = "Salvar";
  const form = document.getElementById("formFuncionario");
  form.onsubmit = (e) => {
    e.preventDefault();
    const lista = getStore("funcionarios");
    const idx   = lista.findIndex(x => x.id === id);
    lista[idx].nome         = document.getElementById("fNome").value.trim();
    lista[idx].email        = document.getElementById("fEmail").value.trim();
    lista[idx].cargo        = document.getElementById("fCargo").value.trim();
    lista[idx].departamento = document.getElementById("fDepartamento").value.trim();
    const p = lista[idx].nome.split(" ");
    lista[idx].iniciais = (p[0][0] + (p[1] ? p[1][0] : p[0][1])).toUpperCase();
    setStore("funcionarios", lista);
    renderFuncionarios();
    fecharModal("modalFuncionario");
    resetFormFuncionario();
  };
  abrirModal("modalFuncionario");
}

function resetFormFuncionario() {
  const form = document.getElementById("formFuncionario");
  if (!form) return;
  form.reset(); form.onsubmit = null;
  document.querySelector("#modalFuncionario h3").textContent         = "Adicionar Funcionário";
  document.querySelector("#formFuncionario .submit-btn").textContent = "Cadastrar";
}

function renderCategorias() {
  const lista = getStore("categorias");
  const container = document.getElementById("listaCategorias");
  if (!container) return;
  if (lista.length === 0) {
    container.innerHTML = `<p style="color:#9ca3af;padding:24px 0;text-align:center;">Nenhuma categoria cadastrada ainda.</p>`;
    return;
  }
  container.innerHTML = lista.map(c => `
    <div class="info-card">
      <h3>${c.nome}</h3>
      <p>${c.descricao}</p>
      <small>Limite de Valor</small>
      <div class="money-value">R$ ${c.limite.toFixed(2).replace(".", ",")}</div>
      <div class="card-actions">
        <button class="ghost-btn" onclick="editarCategoria(${c.id})">✏ Editar</button>
        <button class="icon-danger" onclick="excluirCategoria(${c.id})">🗑 Excluir</button>
      </div>
    </div>
  `).join("");
}

function excluirCategoria(id) {
  if (!confirm("Deseja excluir esta categoria?")) return;
  setStore("categorias", getStore("categorias").filter(c => c.id !== id));
  renderCategorias();
}

function editarCategoria(id) {
  const c = getStore("categorias").find(c => c.id === id);
  if (!c) return;
  document.getElementById("cNome").value      = c.nome;
  document.getElementById("cDescricao").value = c.descricao;
  document.getElementById("cLimite").value    = c.limite;
  document.querySelector("#modalCategoria h3").textContent         = "Editar Categoria";
  document.querySelector("#formCategoria .submit-btn").textContent = "Salvar";
  const form = document.getElementById("formCategoria");
  form.onsubmit = (e) => {
    e.preventDefault();
    const lista = getStore("categorias");
    const idx   = lista.findIndex(x => x.id === id);
    lista[idx].nome      = document.getElementById("cNome").value.trim();
    lista[idx].descricao = document.getElementById("cDescricao").value.trim();
    lista[idx].limite    = parseFloat(document.getElementById("cLimite").value);
    setStore("categorias", lista);
    renderCategorias();
    fecharModal("modalCategoria");
    resetFormCategoria();
  };
  abrirModal("modalCategoria");
}

function resetFormCategoria() {
  const form = document.getElementById("formCategoria");
  if (!form) return;
  form.reset(); form.onsubmit = null;
  document.querySelector("#modalCategoria h3").textContent         = "Adicionar Categoria";
  document.querySelector("#formCategoria .submit-btn").textContent = "Cadastrar";
}

function renderDepartamentos() {
  const lista = getStore("departamentos");
  const container = document.getElementById("listaDepartamentos");
  if (!container) return;
  if (lista.length === 0) {
    container.innerHTML = `<p style="color:#9ca3af;padding:24px 0;text-align:center;">Nenhum departamento cadastrado ainda.</p>`;
    return;
  }
  container.innerHTML = lista.map(d => `
    <div class="info-card">
      <h3>${d.nome}</h3>
      <small>Gestor</small>
      <p class="dept-strong">${d.gestor}</p>
      <small>Funcionários</small>
      <div class="dept-number">${d.funcionarios}</div>
      <div class="card-actions">
        <button class="ghost-btn" onclick="editarDepartamento(${d.id})">✏ Editar</button>
        <button class="icon-danger" onclick="excluirDepartamento(${d.id})">🗑 Excluir</button>
      </div>
    </div>
  `).join("");
}

function excluirDepartamento(id) {
  if (!confirm("Deseja excluir este departamento?")) return;
  setStore("departamentos", getStore("departamentos").filter(d => d.id !== id));
  renderDepartamentos();
}

function editarDepartamento(id) {
  const d = getStore("departamentos").find(d => d.id === id);
  if (!d) return;
  document.getElementById("dNome").value   = d.nome;
  document.getElementById("dGestor").value = d.gestor;
  document.querySelector("#modalDepartamento h3").textContent         = "Editar Departamento";
  document.querySelector("#formDepartamento .submit-btn").textContent = "Salvar";
  const form = document.getElementById("formDepartamento");
  form.onsubmit = (e) => {
    e.preventDefault();
    const lista = getStore("departamentos");
    const idx   = lista.findIndex(x => x.id === id);
    lista[idx].nome   = document.getElementById("dNome").value.trim();
    lista[idx].gestor = document.getElementById("dGestor").value.trim();
    setStore("departamentos", lista);
    renderDepartamentos();
    fecharModal("modalDepartamento");
    resetFormDepartamento();
  };
  abrirModal("modalDepartamento");
}

function resetFormDepartamento() {
  const form = document.getElementById("formDepartamento");
  if (!form) return;
  form.reset(); form.onsubmit = null;
  document.querySelector("#modalDepartamento h3").textContent         = "Adicionar Departamento";
  document.querySelector("#formDepartamento .submit-btn").textContent = "Cadastrar";
}

/* ============================================================
   SOLICITAÇÕES
   ============================================================ */
function initSolicitacoes() {
  popularFiltros();
  renderSolicitacoes();
  atualizarCountersSolicitacoes();

  document.querySelector(".filtros input").addEventListener("input", filtrarSolicitacoes);
  document.getElementById("filtroStatus").addEventListener("change", filtrarSolicitacoes);
  document.getElementById("filtroCat").addEventListener("change", filtrarSolicitacoes);

  const btnNova = document.getElementById("btnNovaSolicitacao");
  if (btnNova) btnNova.addEventListener("click", () => { popularSelectsSolicitacao(); abrirModal("modalNovaSolicitacao"); });

  const formNova = document.getElementById("formNovaSolicitacao");
  if (formNova) {
    formNova.addEventListener("submit", (e) => {
      e.preventDefault();
      const titulo      = document.getElementById("sTitulo").value.trim();
      const funcionario = document.getElementById("sFuncionario").value;
      const categoria   = document.getElementById("sCategoria").value;
      const valor       = parseFloat(document.getElementById("sValor").value);
      const data        = document.getElementById("sData").value;
      if (!titulo || !funcionario || !categoria || isNaN(valor) || !data) return;

      const lista  = getStore("solicitacoes");
      const novaId = nextId(lista);
      const [ano, mes, dia] = data.split("-");
      const novaData = `${dia}/${mes}/${ano}`;

      lista.push({ id: novaId, titulo, funcionario, categoria, valor, data: novaData, status: "pendente", comprovante: `comprovante-${String(novaId).padStart(3,"0")}.pdf` });
      setStore("solicitacoes", lista);

      const aprovs = getStore("aprovacoes");
      const func   = getStore("funcionarios").find(f => f.nome === funcionario);
      aprovs.push({ id: novaId, funcionario, departamento: func ? func.departamento : "—", categoria, data: novaData, valor, status: "pendente", comprovante: `comprovante-${String(novaId).padStart(3,"0")}.pdf`, titulo });
      setStore("aprovacoes", aprovs);

      popularFiltros();
      renderSolicitacoes();
      atualizarCountersSolicitacoes();
      formNova.reset();
      fecharModal("modalNovaSolicitacao");
    });
  }
}

function popularSelectsSolicitacao() {
  const selFunc = document.getElementById("sFuncionario");
  const selCat  = document.getElementById("sCategoria");
  if (selFunc) {
    const funcs = getStore("funcionarios");
    selFunc.innerHTML = `<option value="">Selecione o funcionário</option>` +
      funcs.map(f => `<option value="${f.nome}">${f.nome}</option>`).join("");
  }
  if (selCat) {
    const cats = getStore("categorias");
    selCat.innerHTML = `<option value="">Selecione a categoria</option>` +
      cats.map(c => `<option value="${c.nome}">${c.nome}</option>`).join("");
  }
}

function popularFiltros() {
  const selStatus = document.getElementById("filtroStatus");
  const selCat    = document.getElementById("filtroCat");
  if (!selStatus || !selCat) return;
  const cats = [...new Set(getStore("solicitacoes").map(s => s.categoria))];
  selCat.innerHTML = `<option value="">Todas as categorias</option>` + cats.map(c => `<option value="${c}">${c}</option>`).join("");
  selStatus.innerHTML = `
    <option value="">Todos os status</option>
    <option value="aprovado">Aprovada</option>
    <option value="pendente">Pendente</option>
    <option value="rejeitado">Rejeitada</option>
    <option value="pago">Pago</option>
  `;
}

function filtrarSolicitacoes() {
  const busca  = document.querySelector(".filtros input").value.toLowerCase();
  const status = document.getElementById("filtroStatus").value;
  const cat    = document.getElementById("filtroCat").value;
  renderSolicitacoes(busca, status, cat);
}

function renderSolicitacoes(busca = "", status = "", cat = "") {
  const lista = getStore("solicitacoes").filter(s => {
    const matchBusca  = s.titulo.toLowerCase().includes(busca) || s.funcionario.toLowerCase().includes(busca);
    const matchStatus = !status || s.status === status;
    const matchCat    = !cat    || s.categoria === cat;
    return matchBusca && matchStatus && matchCat;
  });
  const container = document.getElementById("listaSolicitacoes");
  if (!container) return;
  if (lista.length === 0) {
    container.innerHTML = `<p style="color:#9ca3af;padding:24px 0;text-align:center;">Nenhuma solicitação encontrada.</p>`;
    return;
  }
  const labels = { aprovado: "Aprovada", pendente: "Pendente", rejeitado: "Rejeitada", pago: "Pago" };
  container.innerHTML = lista.map(s => `
    <div class="solicitacao">
      <div class="sol-header">
        <strong>Solicitação #${s.id}</strong>
        <span class="status ${s.status}">${labels[s.status] || s.status}</span>
      </div>
      <p style="color:#374151;font-size:14px;margin:4px 0 0;">${s.titulo}</p>
      <div class="sol-info">
        <span>👤 ${s.funcionario}</span>
        <span>🏷 ${s.categoria}</span>
        <span>📅 ${s.data}</span>
        <span class="valor">R$ ${s.valor.toFixed(2).replace(".", ",")}</span>
      </div>
      <div class="sol-footer">
        <span>📎 ${s.comprovante}</span>
        <div class="sol-footer-actions">
          <button class="sol-btn" onclick="abrirDetalhes(${s.id})">Detalhes</button>
          <button class="sol-btn danger" onclick="excluirSolicitacao(${s.id})">🗑 Excluir</button>
        </div>
      </div>
    </div>
  `).join("");
  atualizarCountersSolicitacoes();
}

function atualizarCountersSolicitacoes() {
  const lista      = getStore("solicitacoes");
  const valorTotal = lista.reduce((a, s) => a + s.valor, 0);
  const pendentes  = lista.filter(s => s.status === "pendente").length;
  const aprovadas  = lista.filter(s => s.status === "aprovado" || s.status === "pago").length;
  const els = document.querySelectorAll(".sol-card h2");
  if (els[0]) els[0].textContent = lista.length;
  if (els[1]) els[1].textContent = `R$ ${valorTotal.toFixed(2).replace(".", ",")}`;
  if (els[2]) els[2].textContent = pendentes;
  if (els[3]) els[3].textContent = aprovadas;
}

function excluirSolicitacao(id) {
  if (!confirm("Deseja excluir esta solicitação?")) return;
  setStore("solicitacoes", getStore("solicitacoes").filter(s => s.id !== id));
  setStore("aprovacoes",   getStore("aprovacoes").filter(a => a.id !== id));
  popularFiltros();
  renderSolicitacoes();
}

/* ============================================================
   APROVAÇÕES
   ============================================================ */
let aprovacaoAtualId = null;

function initAprovacoes() {
  renderAprovacoes();
  renderHistorico();
}

function renderAprovacoes() {
  const lista = getStore("aprovacoes").filter(a => a.status === "pendente");
  const container = document.getElementById("listaAprovacoes");
  if (!container) return;

  const valorTotal = lista.reduce((a, x) => a + x.valor, 0);
  const hist       = getStore("historico");
  const aprovHoje  = hist.filter(h => h.hora.startsWith("Hoje")).length;
  const cards      = document.querySelectorAll(".approval-summary .summary-card h2");
  if (cards[0]) cards[0].textContent = lista.length;
  if (cards[1]) cards[1].textContent = `R$ ${valorTotal.toFixed(2).replace(".", ",")}`;
  if (cards[2]) cards[2].textContent = aprovHoje;

  if (lista.length === 0) {
    container.innerHTML = `<p style="color:#9ca3af;padding:24px 0;text-align:center;">Nenhuma solicitação pendente de aprovação. ✅</p>`;
    return;
  }
  container.innerHTML = lista.map(a => `
    <div class="approval-item">
      <div class="approval-top">
        <div><h3>Solicitação #${a.id}</h3><p>${a.titulo}</p></div>
        <span class="approval-badge pending">Pendente</span>
      </div>
      <div class="approval-grid">
        <div class="approval-data"><small>Funcionário</small><strong>${a.funcionario}</strong><span>${a.departamento}</span></div>
        <div class="approval-data"><small>Categoria</small><strong>${a.categoria}</strong></div>
        <div class="approval-data"><small>Data</small><strong>${a.data}</strong></div>
        <div class="approval-data"><small>Valor</small><strong class="money-green">R$ ${a.valor.toFixed(2).replace(".", ",")}</strong></div>
      </div>
      <div class="approval-file">📎 Comprovante: ${a.comprovante}</div>
      <div class="approval-actions">
        <button class="btn-approve" onclick="abrirModalAprovacao(${a.id}, 'aprovar')">✔ Aprovar</button>
        <button class="btn-reject"  onclick="abrirModalAprovacao(${a.id}, 'rejeitar')">✖ Rejeitar</button>
      </div>
    </div>
  `).join("");
}

function abrirModalAprovacao(id, tipo) {
  aprovacaoAtualId = id;
  const a = getStore("aprovacoes").find(x => x.id === id);
  if (!a) return;
  const infoHtml = `
    <p><strong>Funcionário:</strong> ${a.funcionario}</p>
    <p><strong>Categoria:</strong> ${a.categoria}</p>
    <p><strong>Valor:</strong> R$ ${a.valor.toFixed(2).replace(".", ",")}</p>
  `;
  if (tipo === "aprovar") {
    document.querySelector("#modalAprovar h3").textContent = `Aprovar Solicitação #${a.id}`;
    document.querySelector("#modalAprovar .approval-info-box").innerHTML = infoHtml;
    abrirModal("modalAprovar");
  } else {
    document.querySelector("#modalRejeitar h3").textContent = `Rejeitar Solicitação #${a.id}`;
    document.querySelector("#modalRejeitar .approval-info-box").innerHTML = infoHtml;
    abrirModal("modalRejeitar");
  }
}

function confirmarAprovacao() {
  if (!aprovacaoAtualId) return;
  const lista = getStore("aprovacoes");
  const a     = lista.find(x => x.id === aprovacaoAtualId);
  if (a) {
    a.status = "aprovado"; setStore("aprovacoes", lista);
    const agora = new Date();
    const hora  = `Hoje, ${String(agora.getHours()).padStart(2,"0")}:${String(agora.getMinutes()).padStart(2,"0")}`;
    const hist  = getStore("historico");
    hist.unshift({ solicitacao: `#${a.id}`, funcionario: a.funcionario, hora, valor: a.valor, resultado: "Aprovado" });
    setStore("historico", hist);
    const solic = getStore("solicitacoes");
    const s     = solic.find(x => x.id === a.id);
    if (s) { s.status = "aprovado"; setStore("solicitacoes", solic); }
    const pags = getStore("pagamentos");
    pags.push({ id: a.id, funcionario: a.funcionario, categoria: a.categoria, valor: a.valor, dataAprov: a.data, dataPag: "-", metodo: "💳 Transferência Bancária", status: "waiting" });
    setStore("pagamentos", pags);
  }
  fecharModal("modalAprovar"); aprovacaoAtualId = null;
  renderAprovacoes(); renderHistorico();
}

function confirmarRejeicao() {
  if (!aprovacaoAtualId) return;
  const lista = getStore("aprovacoes");
  const a     = lista.find(x => x.id === aprovacaoAtualId);
  if (a) {
    a.status = "rejeitado"; setStore("aprovacoes", lista);
    const agora = new Date();
    const hora  = `Hoje, ${String(agora.getHours()).padStart(2,"0")}:${String(agora.getMinutes()).padStart(2,"0")}`;
    const hist  = getStore("historico");
    hist.unshift({ solicitacao: `#${a.id}`, funcionario: a.funcionario, hora, valor: a.valor, resultado: "Rejeitado" });
    setStore("historico", hist);
    const solic = getStore("solicitacoes");
    const s     = solic.find(x => x.id === a.id);
    if (s) { s.status = "rejeitado"; setStore("solicitacoes", solic); }
  }
  fecharModal("modalRejeitar"); aprovacaoAtualId = null;
  renderAprovacoes(); renderHistorico();
}

function renderHistorico() {
  const hist      = getStore("historico");
  const container = document.getElementById("listaHistorico");
  if (!container) return;
  if (hist.length === 0) {
    container.innerHTML = `<p style="color:#9ca3af;padding:16px;text-align:center;">Nenhum histórico disponível.</p>`;
    return;
  }
  container.innerHTML = hist.slice(0, 10).map(h => `
    <div class="history-item">
      <div>
        <strong>Solicitação ${h.solicitacao} — ${h.funcionario}</strong>
        <span>${h.hora}</span>
      </div>
      <div class="history-right">
        <strong>R$ ${h.valor.toFixed(2).replace(".", ",")}</strong>
        <small class="history-approved" style="${h.resultado === "Rejeitado" ? "color:#ef4444;" : ""}">${h.resultado}</small>
      </div>
    </div>
  `).join("");
}

/* ============================================================
   PAGAMENTOS
   ============================================================ */
function initPagamentos() {
  renderPagamentos();
  document.getElementById("buscarPagamento").addEventListener("input", filtrarPagamentos);
  document.getElementById("filtrarStatus").addEventListener("change", filtrarPagamentos);
  const exportBtn = document.querySelector(".export-btn");
  if (exportBtn) exportBtn.addEventListener("click", exportarRelatorio);
}

function filtrarPagamentos() {
  renderPagamentos(
    document.getElementById("buscarPagamento").value.toLowerCase(),
    document.getElementById("filtrarStatus").value
  );
}

function renderPagamentos(busca = "", status = "") {
  const todos = getStore("pagamentos");
  const lista = todos.filter(p => {
    const matchBusca  = p.funcionario.toLowerCase().includes(busca) || p.categoria.toLowerCase().includes(busca) || String(p.id).includes(busca);
    const matchStatus = !status || p.status === status;
    return matchBusca && matchStatus;
  });

  const pagos    = todos.filter(p => p.status === "paid");
  const aguard   = todos.filter(p => p.status === "waiting");
  const proc     = todos.filter(p => p.status === "processing");
  const totalVal = todos.reduce((a, p) => a + p.valor, 0);
  const pagoVal  = pagos.reduce((a, p) => a + p.valor, 0);
  const pendVal  = [...aguard, ...proc].reduce((a, p) => a + p.valor, 0);

  const mini = document.querySelectorAll(".payment-mini-summary .summary-card h2");
  if (mini[0]) mini[0].textContent = todos.length;
  if (mini[1]) mini[1].textContent = aguard.length;
  if (mini[2]) mini[2].textContent = proc.length;
  if (mini[3]) mini[3].textContent = pagos.length;
  if (mini[4]) mini[4].textContent = `R$ ${totalVal.toFixed(2).replace(".", ",")}`;

  const hl = document.querySelectorAll(".payment-highlight-value");
  if (hl[0]) hl[0].textContent = `R$ ${pagoVal.toFixed(2).replace(".", ",")}`;
  if (hl[1]) hl[1].textContent = `R$ ${pendVal.toFixed(2).replace(".", ",")}`;
  const hs = document.querySelectorAll(".payment-highlight-sub");
  if (hs[0]) hs[0].textContent = `${pagos.length} pagamento(s) realizado(s)`;
  if (hs[1]) hs[1].textContent = `${aguard.length + proc.length} pagamento(s) pendente(s)`;

  const tbody = document.getElementById("tabelaPagamentos");
  if (!tbody) return;
  if (lista.length === 0) {
    tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;color:#9ca3af;padding:24px;">Nenhum pagamento encontrado.</td></tr>`;
    return;
  }
  const statusLabel = { paid: "Pago", processing: "Processando", waiting: "Aguardando" };
  const statusClass = { paid: "paid", processing: "processing", waiting: "waiting" };
  tbody.innerHTML = lista.map(p => `
    <tr>
      <td>#${p.id}</td>
      <td>${p.funcionario}</td>
      <td>${p.categoria}</td>
      <td class="td-money">R$ ${p.valor.toFixed(2).replace(".", ",")}</td>
      <td>${p.dataAprov}</td>
      <td>${p.dataPag}</td>
      <td>${p.metodo}</td>
      <td><span class="table-status ${statusClass[p.status]}">${statusLabel[p.status]}</span></td>
      <td>${acaoPagamento(p)}</td>
    </tr>
  `).join("");
}

function acaoPagamento(p) {
  if (p.status === "paid")       return `<span class="table-finished">✔ Concluído</span>`;
  if (p.status === "processing") return `<button class="table-action-btn confirm" onclick="confirmarPagamento(${p.id})">✔ Confirmar</button>`;
  if (p.status === "waiting")    return `<button class="table-action-btn neutral" onclick="processarPagamento(${p.id})">Processar</button>`;
  return "";
}

function processarPagamento(id) {
  const lista = getStore("pagamentos");
  const p = lista.find(x => x.id === id);
  if (p) { p.status = "processing"; setStore("pagamentos", lista); renderPagamentos(); }
}

function confirmarPagamento(id) {
  const lista = getStore("pagamentos");
  const p = lista.find(x => x.id === id);
  if (p) {
    p.status = "paid";
    const hoje = new Date();
    p.dataPag = `${String(hoje.getDate()).padStart(2,"0")}/${String(hoje.getMonth()+1).padStart(2,"0")}/${hoje.getFullYear()}`;
    setStore("pagamentos", lista);
    const solic = getStore("solicitacoes");
    const s = solic.find(x => x.id === id);
    if (s) { s.status = "pago"; setStore("solicitacoes", solic); }
    renderPagamentos();
  }
}

function exportarRelatorio() {
  const pags = getStore("pagamentos");
  if (pags.length === 0) { alert("Nenhum pagamento para exportar."); return; }
  let csv = "ID,Funcionário,Categoria,Valor,Data Aprovação,Data Pagamento,Método,Status\n";
  const statusLabel = { paid: "Pago", processing: "Processando", waiting: "Aguardando" };
  csv += pags.map(p =>
    `#${p.id},"${p.funcionario}","${p.categoria}","R$ ${p.valor.toFixed(2).replace(".",",")}","${p.dataAprov}","${p.dataPag}","${p.metodo.replace(/[^\w\s]/g,"")}","${statusLabel[p.status]}"`
  ).join("\n");
  const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
  const url  = URL.createObjectURL(blob);
  const a    = document.createElement("a");
  a.href = url; a.download = "relatorio_pagamentos.csv"; a.click();
  URL.revokeObjectURL(url);
}

/* ============================================================
   HOME FUNCIONÁRIO — Dashboard pessoal
   ============================================================ */
function initHomeFuncionario() {
  const usuario = getData("rf_usuario");
  if (!usuario) { window.location.href = "login.html"; return; }
  if (usuario.tipo !== "funcionario") { window.location.href = "home.php"; return; }

  const todasSolic = getStore("solicitacoes");
  const solic      = todasSolic.filter(s => s.funcionario === usuario.nome);

  const total      = solic.length;
  const valorTotal = solic.reduce((a, s) => a + s.valor, 0);
  const aprovadas  = solic.filter(s => s.status === "aprovado" || s.status === "pago").length;
  const pendentes  = solic.filter(s => s.status === "pendente").length;
  const taxaAprov  = total > 0 ? Math.round((aprovadas / total) * 100) : 0;
  const ticketMed  = total > 0 ? (valorTotal / total) : 0;
  const valorPend  = solic.filter(s => s.status === "pendente").reduce((a, s) => a + s.valor, 0);

  const c1 = document.querySelectorAll(".sol-resumo-card h2");
  if (c1[0]) c1[0].textContent = total;
  if (c1[1]) c1[1].textContent = total > 0 ? `R$ ${valorTotal.toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ".")}` : "R$ 0";
  if (c1[2]) c1[2].textContent = aprovadas;
  if (c1[3]) c1[3].textContent = pendentes;

  const c2 = document.querySelectorAll(".sol-destaque-card h2");
  if (c2[0]) c2[0].textContent = total > 0 ? taxaAprov + "%" : "—";
  if (c2[1]) c2[1].textContent = total > 0 ? `R$ ${valorPend.toFixed(2).replace(".", ",")}` : "—";
  if (c2[2]) c2[2].textContent = total > 0 ? `R$ ${ticketMed.toFixed(0)}` : "—";

  const listaAtiv = document.getElementById("ultimasSolicitacoes");
  if (listaAtiv) {
    if (solic.length === 0) {
      listaAtiv.innerHTML = `<li style="color:#9ca3af;">Nenhuma solicitação ainda.</li>`;
    } else {
      const labels = { aprovado: "✅ Aprovada", pendente: "⏳ Pendente", rejeitado: "❌ Rejeitada", pago: "💰 Pago" };
      listaAtiv.innerHTML = [...solic].reverse().slice(0, 8).map(s => `
        <li>${labels[s.status] || "📄"} — <strong>${s.titulo}</strong>
          <span style="color:#9ca3af;font-size:12px;"> R$ ${s.valor.toFixed(2).replace(".", ",")} · ${s.data}</span>
        </li>
      `).join("");
    }
  }

  desenharGraficos(solic);
}

/* ============================================================
   MINHAS SOLICITAÇÕES — perfil funcionário
   ============================================================ */
function initMinhasSolicitacoes() {
  const usuario = getData("rf_usuario");
  if (!usuario) { window.location.href = "login.php"; return; }
  if (usuario.tipo !== "funcionario") { window.location.href = "solicitacoes.php"; return; }

  popularFiltrosFuncionario();
  renderMinhasSolicitacoes();
  atualizarCountersMinhas();

  document.querySelector(".filtros input").addEventListener("input", filtrarMinhasSolicitacoes);
  document.getElementById("filtroStatus").addEventListener("change", filtrarMinhasSolicitacoes);
  document.getElementById("filtroCat").addEventListener("change", filtrarMinhasSolicitacoes);

  const btnNova = document.getElementById("btnNovaSolicitacao");
  if (btnNova) btnNova.addEventListener("click", () => {
    popularSelectsFuncionario();
    abrirModal("modalNovaSolicitacao");
  });

  const formNova = document.getElementById("formNovaSolicitacao");
  if (formNova) {
    formNova.addEventListener("submit", (e) => {
      e.preventDefault();
      const titulo      = document.getElementById("sTitulo").value.trim();
      const funcionario = document.getElementById("sFuncionario").value;
      const categoria   = document.getElementById("sCategoria").value;
      const valor       = parseFloat(document.getElementById("sValor").value);
      const data        = document.getElementById("sData").value;
      if (!titulo || !funcionario || !categoria || isNaN(valor) || !data) return;

      const lista  = getStore("solicitacoes");
      const novaId = nextId(lista);
      const [ano, mes, dia] = data.split("-");
      const novaData = `${dia}/${mes}/${ano}`;

      lista.push({ id: novaId, titulo, funcionario, categoria, valor, data: novaData, status: "pendente", comprovante: `comprovante-${String(novaId).padStart(3,"0")}.pdf` });
      setStore("solicitacoes", lista);

      const aprovs = getStore("aprovacoes");
      const func   = getStore("funcionarios").find(f => f.nome === funcionario);
      aprovs.push({ id: novaId, funcionario, departamento: func ? func.departamento : "—", categoria, data: novaData, valor, status: "pendente", comprovante: `comprovante-${String(novaId).padStart(3,"0")}.pdf`, titulo });
      setStore("aprovacoes", aprovs);

      popularFiltrosFuncionario();
      renderMinhasSolicitacoes();
      atualizarCountersMinhas();
      formNova.reset();
      fecharModal("modalNovaSolicitacao");
    });
  }
}

function popularSelectsFuncionario() {
  const usuario = getData("rf_usuario");
  const selFunc = document.getElementById("sFuncionario");
  const selCat  = document.getElementById("sCategoria");

  if (selFunc) {
    const funcs = getStore("funcionarios");
    // Monta options e pré-seleciona o usuário logado se existir no cadastro
    selFunc.innerHTML = `<option value="">Selecione o funcionário</option>` +
      funcs.map(f => `<option value="${f.nome}"${f.nome === usuario.nome ? " selected" : ""}>${f.nome}</option>`).join("");

    // Se não encontrado no cadastro, adiciona temporariamente o nome do usuário logado
    const encontrado = funcs.find(f => f.nome === usuario.nome);
    if (!encontrado) {
      selFunc.innerHTML = `<option value="${usuario.nome}" selected>${usuario.nome}</option>` +
        funcs.map(f => `<option value="${f.nome}">${f.nome}</option>`).join("");
    }
  }

  if (selCat) {
    const cats = getStore("categorias");
    selCat.innerHTML = `<option value="">Selecione a categoria</option>` +
      cats.map(c => `<option value="${c.nome}">${c.nome}</option>`).join("");
  }
}

function popularFiltrosFuncionario() {
  const usuario   = getData("rf_usuario");
  const minhas    = getStore("solicitacoes").filter(s => s.funcionario === usuario.nome);
  const selStatus = document.getElementById("filtroStatus");
  const selCat    = document.getElementById("filtroCat");
  if (!selStatus || !selCat) return;
  const cats = [...new Set(minhas.map(s => s.categoria))];
  selCat.innerHTML = `<option value="">Todas as categorias</option>` + cats.map(c => `<option value="${c}">${c}</option>`).join("");
  selStatus.innerHTML = `
    <option value="">Todos os status</option>
    <option value="aprovado">Aprovada</option>
    <option value="pendente">Pendente</option>
    <option value="rejeitado">Rejeitada</option>
    <option value="pago">Pago</option>
  `;
}

function filtrarMinhasSolicitacoes() {
  const busca  = document.querySelector(".filtros input").value.toLowerCase();
  const status = document.getElementById("filtroStatus").value;
  const cat    = document.getElementById("filtroCat").value;
  renderMinhasSolicitacoes(busca, status, cat);
}

function renderMinhasSolicitacoes(busca = "", status = "", cat = "") {
  const usuario = getData("rf_usuario");
  if (!usuario) return;

  const lista = getStore("solicitacoes").filter(s => {
    const isMinha    = s.funcionario === usuario.nome;
    const matchBusca = s.titulo.toLowerCase().includes(busca);
    const matchStatus= !status || s.status === status;
    const matchCat   = !cat    || s.categoria === cat;
    return isMinha && matchBusca && matchStatus && matchCat;
  });

  const container = document.getElementById("listaSolicitacoes");
  if (!container) return;

  if (lista.length === 0) {
    container.innerHTML = `<p style="color:#9ca3af;padding:24px 0;text-align:center;">Nenhuma solicitação encontrada.</p>`;
    atualizarCountersMinhas();
    return;
  }

  const labels = { aprovado: "Aprovada", pendente: "Pendente", rejeitado: "Rejeitada", pago: "Pago" };
  container.innerHTML = lista.map(s => `
    <div class="solicitacao">
      <div class="sol-header">
        <strong>Solicitação #${s.id}</strong>
        <span class="status ${s.status}">${labels[s.status] || s.status}</span>
      </div>
      <p style="color:#374151;font-size:14px;margin:4px 0 0;">${s.titulo}</p>
      <div class="sol-info">
        <span>🏷 ${s.categoria}</span>
        <span>📅 ${s.data}</span>
        <span class="valor">R$ ${s.valor.toFixed(2).replace(".", ",")}</span>
      </div>
      <div class="sol-footer">
        <span>📎 ${s.comprovante}</span>
        <div class="sol-footer-actions">
          <button class="sol-btn" onclick="abrirDetalhes(${s.id})">Detalhes</button>
        </div>
      </div>
    </div>
  `).join("");
  atualizarCountersMinhas();
}

function atualizarCountersMinhas() {
  const usuario = getData("rf_usuario");
  if (!usuario) return;
  const lista      = getStore("solicitacoes").filter(s => s.funcionario === usuario.nome);
  const valorTotal = lista.reduce((a, s) => a + s.valor, 0);
  const pendentes  = lista.filter(s => s.status === "pendente").length;
  const aprovadas  = lista.filter(s => s.status === "aprovado" || s.status === "pago").length;
  const els = document.querySelectorAll(".sol-card h2");
  if (els[0]) els[0].textContent = lista.length;
  if (els[1]) els[1].textContent = `R$ ${valorTotal.toFixed(2).replace(".", ",")}`;
  if (els[2]) els[2].textContent = pendentes;
  if (els[3]) els[3].textContent = aprovadas;
}

/* ============================================================
   NAVBAR — Menu hambúrguer (responsivo)
   ============================================================ */
function toggleMenu() {
  const center = document.querySelector(".navbar-center");
  const right  = document.querySelector(".navbar-right");
  const toggle = document.getElementById("navToggle");

  if (!center) return;
  center.classList.toggle("menu-open");
  if (right) right.classList.toggle("menu-open");

  // Animar as barras do ícone
  const bars = toggle ? toggle.querySelectorAll("span") : [];
  if (center.classList.contains("menu-open")) {
    if (bars[0]) bars[0].style.transform = "rotate(45deg) translate(5px, 5px)";
    if (bars[1]) bars[1].style.opacity   = "0";
    if (bars[2]) bars[2].style.transform = "rotate(-45deg) translate(5px, -5px)";
  } else {
    if (bars[0]) bars[0].style.transform = "";
    if (bars[1]) bars[1].style.opacity   = "";
    if (bars[2]) bars[2].style.transform = "";
  }
}

// Fecha o menu ao clicar em um link (mobile UX)
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".navbar-center .nav-link").forEach(link => {
    link.addEventListener("click", () => {
      const center = document.querySelector(".navbar-center");
      const right  = document.querySelector(".navbar-right");
      if (center) center.classList.remove("menu-open");
      if (right)  right.classList.remove("menu-open");
    });
  });
});

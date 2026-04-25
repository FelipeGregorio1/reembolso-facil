<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reembolso Fácil — Cadastros</title>
  <link rel="stylesheet" href="../assets/global.css">
  <link rel="stylesheet" href="../assets/base.css">
  <link rel="stylesheet" href="../assets/cadastros.css">
  <script src="../assets/script.js" defer></script>
</head>
<header class="top-navbar">
  <nav class="navbar-center">
    <a href="home.php" class="brand"><img src="Logo_ReembolsoFacil.png" alt="Reembolso Fácil" class="brand-logo"></a>
    <button class="navbar-toggle" id="navToggle" onclick="toggleMenu()" aria-label="Menu"></button>
    <a href="home.php" class="nav-link"><span>Home</span></a>
    <a href="cadastros.php" class="nav-link active"><span>Cadastros</span></a>
    <a href="solicitacoes.php" class="nav-link"><span>Solicitações</span></a>
    <a href="aprovacoes.php" class="nav-link"><span>Aprovações</span></a>
    <a href="pagamentos.php" class="nav-link"><span>Pagamentos</span></a>
    <div class="navbar-right">
      <div class="navbar-user">
        <span class="user-icon">◌</span>
        <div class="user-info"><strong>—</strong><small>—</small></div>
      </div>
      <button class="logout-link" onclick="logout()">Sair</button>
    </div>
  </nav>
</header>
<body data-page="cadastros">
  <div class="app-layout">
    <div class="main">
      <main class="content">
        <section class="page-header">
          <h1>Cadastros</h1>
          <p>Gerencie funcionários, categorias e departamentos</p>
        </section>

        <section class="tabs-section">
          <div class="tabs-header">
            <button class="tab-btn active" data-tab="funcionarios">Funcionários</button>
            <button class="tab-btn" data-tab="categorias">Categorias</button>
            <button class="tab-btn" data-tab="departamentos">Departamentos</button>
          </div>

          <div class="tab-content active" id="funcionarios">
            <div class="section-toolbar">
              <div class="search-box">
                <!-- <span>🔍</span> -->
                <input type="text" placeholder="Buscar funcionário..." />
              </div>
              <button class="primary-btn" onclick="abrirModal('modalFuncionario')">+ Novo Funcionário</button>
            </div>
            <div class="list-cards" id="listaFuncionarios"></div>
          </div>

          <div class="tab-content" id="categorias">
            <div class="section-toolbar">
              <div></div>
              <button class="primary-btn" onclick="abrirModal('modalCategoria')">+ Nova Categoria</button>
            </div>
            <div class="grid-cards" id="listaCategorias"></div>
          </div>

          <div class="tab-content" id="departamentos">
            <div class="section-toolbar">
              <div></div>
              <button class="primary-btn" onclick="abrirModal('modalDepartamento')">+ Novo Departamento</button>
            </div>
            <div class="grid-cards dept-grid" id="listaDepartamentos"></div>
          </div>
        </section>
      </main>
      <footer class="footer">© 2026 Reembolso Fácil — DevFinance | P2 — Aplicação Web Dinâmica</footer>
    </div>
  </div>

  <!-- MODAL FUNCIONÁRIO -->
  <div class="modal-overlay" id="modalFuncionario">
    <div class="modal-box">
      <div class="modal-header">
        <div><h3>Adicionar Funcionário</h3><p>Cadastre um novo funcionário no sistema</p></div>
        <button class="modal-close" onclick="fecharModal('modalFuncionario'); resetFormFuncionario()">×</button>
      </div>
      <form class="modal-form" id="formFuncionario">
        <label>Nome Completo</label>
        <input id="fNome" type="text" placeholder="Ex: João da Silva" required />
        <label>E-mail</label>
        <input id="fEmail" type="email" placeholder="joao.silva@empresa.com" required />
        <label>Cargo</label>
        <input id="fCargo" type="text" placeholder="Ex: Analista" required />
        <label>Departamento</label>
        <input id="fDepartamento" type="text" placeholder="Ex: Comercial" required />
        <button type="submit" class="submit-btn">Cadastrar</button>
      </form>
    </div>
  </div>

  <!-- MODAL CATEGORIA -->
  <div class="modal-overlay" id="modalCategoria">
    <div class="modal-box">
      <div class="modal-header">
        <div><h3>Adicionar Categoria</h3><p>Cadastre uma nova categoria de reembolso</p></div>
        <button class="modal-close" onclick="fecharModal('modalCategoria'); resetFormCategoria()">×</button>
      </div>
      <form class="modal-form" id="formCategoria">
        <label>Nome da Categoria</label>
        <input id="cNome" type="text" placeholder="Ex: Alimentação" required />
        <label>Descrição</label>
        <input id="cDescricao" type="text" placeholder="Descrição da categoria" required />
        <label>Limite de Valor (R$)</label>
        <input id="cLimite" type="number" placeholder="150" min="0" step="0.01" required />
        <button type="submit" class="submit-btn">Cadastrar</button>
      </form>
    </div>
  </div>

  <!-- MODAL DEPARTAMENTO -->
  <div class="modal-overlay" id="modalDepartamento">
    <div class="modal-box small-modal">
      <div class="modal-header">
        <div><h3>Adicionar Departamento</h3><p>Cadastre um novo departamento</p></div>
        <button class="modal-close" onclick="fecharModal('modalDepartamento'); resetFormDepartamento()">×</button>
      </div>
      <form class="modal-form" id="formDepartamento">
        <label>Nome do Departamento</label>
        <input id="dNome" type="text" placeholder="Ex: Comercial" required />
        <label>Gestor</label>
        <input id="dGestor" type="text" placeholder="Nome do gestor" required />
        <button type="submit" class="submit-btn">Cadastrar</button>
      </form>
    </div>
  </div>
</body>
</html>

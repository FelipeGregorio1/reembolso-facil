<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reembolso Fácil — Solicitações</title>
  <link rel="stylesheet" href="../assets/global.css">
  <link rel="stylesheet" href="../assets/base.css">
  <link rel="stylesheet" href="../assets/solicitacoes.css">
  <script src="../assets/script.js" defer></script>
  <script>
    // Redireciona funcionário para suas solicitações pessoais
    (function() {
      try {
        var u = JSON.parse(localStorage.getItem("rf_usuario"));
        if (u && u.tipo === "funcionario") window.location.replace("minhas-solicitacoes.php");
      } catch(e) {}
    })();
  </script>
</head>
<header class="top-navbar">
  <nav class="navbar-center">
    <a href="home.php" class="brand"><img src="Logo_ReembolsoFacil.png" alt="Reembolso Fácil" class="brand-logo"></a>
    <button class="navbar-toggle" id="navToggle" onclick="toggleMenu()" aria-label="Menu"></button>
    <a href="home.php" class="nav-link"><span>Home</span></a>
    <a href="cadastros.php" class="nav-link"><span>Cadastros</span></a>
    <a href="solicitacoes.php" class="nav-link active"><span>Solicitações</span></a>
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
<body data-page="solicitacoes">
<div class="app-layout">
  <div class="main">
    <main class="content">

      <div class="sol-page-header">
        <div>
          <h1>Solicitações de Reembolso</h1>
          <p>Visualize e gerencie todas as solicitações</p>
        </div>
        <button id="btnNovaSolicitacao" class="primary-btn">+ Nova Solicitação</button>
      </div>

      <div class="sol-cards">
        <div class="sol-card"><p>Total de Solicitações</p><h2>0</h2></div>
        <div class="sol-card"><p>Valor Total</p><h2 style="color:#16a34a;">R$ 0,00</h2></div>
        <div class="sol-card"><p>Pendentes</p><h2>0</h2></div>
        <div class="sol-card"><p>Aprovadas</p><h2>0</h2></div>
      </div>

      <div class="filtros">
        <input placeholder="Buscar por título ou funcionário..." />
        <select id="filtroStatus"><option value="">Todos os status</option></select>
        <select id="filtroCat"><option value="">Todas as categorias</option></select>
      </div>

      <div class="lista" id="listaSolicitacoes"></div>

    </main>
    <footer class="footer">© 2026 Reembolso Fácil — DevFinance | P2 — Aplicação Web Dinâmica</footer>
  </div>
</div>

<!-- MODAL DETALHES -->
<div class="modal" id="modalDetalhes">
  <div class="modal-box">
    <div class="modal-header">
      <h3>Detalhes da Solicitação</h3>
      <button onclick="fecharDetalhes()" style="background:transparent;border:none;font-size:22px;cursor:pointer;color:#6b7280;width:auto;padding:0;">✖</button>
    </div>
    <div class="modal-body"></div>
  </div>
</div>

<!-- MODAL NOVA SOLICITAÇÃO -->
<div class="modal-overlay" id="modalNovaSolicitacao">
  <div class="modal-box">
    <div class="modal-header">
      <div><h3>Nova Solicitação</h3><p>Cadastre uma nova solicitação de reembolso</p></div>
      <button class="modal-close" onclick="fecharModal('modalNovaSolicitacao')">×</button>
    </div>
    <form class="modal-form" id="formNovaSolicitacao">
      <label>Descrição</label>
      <input id="sTitulo" type="text" placeholder="Ex: Almoço com cliente" required />
      <label>Funcionário</label>
      <select id="sFuncionario" required></select>
      <label>Categoria</label>
      <select id="sCategoria" required></select>
      <label>Valor (R$)</label>
      <input id="sValor" type="number" placeholder="0.00" min="0" step="0.01" required />
      <label>Data</label>
      <input id="sData" type="date" required />
      <button type="submit" class="submit-btn">Cadastrar Solicitação</button>
    </form>
  </div>
</div>
</body>
</html>

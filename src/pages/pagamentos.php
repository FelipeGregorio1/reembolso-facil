<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reembolso Fácil — Pagamentos</title>
  <link rel="stylesheet" href="../assets/global.css">
  <link rel="stylesheet" href="../assets/base.css">
  <link rel="stylesheet" href="../assets/pagamentos.css">
  <script src="../assets/script.js" defer></script>
</head>
<header class="top-navbar">
  <nav class="navbar-center">
    <a href="home.php" class="brand"><img src="Logo_ReembolsoFacil.png" alt="Reembolso Fácil" class="brand-logo"></a>
    <button class="navbar-toggle" id="navToggle" onclick="toggleMenu()" aria-label="Menu"></button>
    <a href="home.php" class="nav-link"><span>Home</span></a>
    <a href="cadastros.php" class="nav-link"><span>Cadastros</span></a>
    <a href="solicitacoes.php" class="nav-link"><span>Solicitações</span></a>
    <a href="aprovacoes.php" class="nav-link"><span>Aprovações</span></a>
    <a href="pagamentos.php" class="nav-link active"><span>Pagamentos</span></a>
    <div class="navbar-right">
      <div class="navbar-user">
        <span class="user-icon">◌</span>
        <div class="user-info"><strong>—</strong><small>—</small></div>
      </div>
      <button class="logout-link" onclick="logout()">Sair</button>
    </div>
  </nav>
</header>
<body data-page="pagamentos">
  <div class="app-layout">
    <div class="main">
      <main class="content">
        <section class="page-header page-header-inline">
          <div>
            <h1>Pagamentos</h1>
            <p>Controle de pagamentos de reembolsos</p>
          </div>
          <button class="export-btn">📄 Exportar Relatório</button>
        </section>

        <section class="payment-mini-summary">
          <div class="summary-card"><small>Total</small><h2>0</h2></div>
          <div class="summary-card"><small>Aguardando</small><h2 class="summary-orange">0</h2></div>
          <div class="summary-card"><small>Processando</small><h2 class="summary-blue">0</h2></div>
          <div class="summary-card"><small>Pagos</small><h2 class="summary-green">0</h2></div>
          <div class="summary-card"><small>Valor Total</small><h2 class="summary-green">R$ 0,00</h2></div>
        </section>

        <section class="payment-highlight-grid">
          <div class="payment-highlight-card">
            <div class="payment-highlight-label">Valor Total Pago</div>
            <div class="payment-highlight-value green-text">R$ 0,00</div>
            <div class="payment-highlight-sub">0 pagamentos realizados</div>
          </div>
          <div class="payment-highlight-card">
            <div class="payment-highlight-label">Valor Pendente</div>
            <div class="payment-highlight-value orange-text">R$ 0,00</div>
            <div class="payment-highlight-sub">0 pagamentos pendentes</div>
          </div>
        </section>

        <section class="payment-filters-box">
          <h3>Filtros</h3>
          <div class="payment-filters">
            <div class="search-box search-grow">
              <input id="buscarPagamento" type="text" placeholder="Buscar por funcionário, categoria ou ID..." />
            </div>
            <select id="filtrarStatus" class="payment-select">
              <option value="">Todos os status</option>
              <option value="waiting">Aguardando</option>
              <option value="processing">Processando</option>
              <option value="paid">Pago</option>
            </select>
          </div>
        </section>

        <section class="payment-table-wrapper">
          <table class="payment-table">
            <thead>
              <tr>
                <th>ID Sol.</th>
                <th>Funcionário</th>
                <th>Categoria</th>
                <th>Valor</th>
                <th>Data Aprovação</th>
                <th>Data Pagamento</th>
                <th>Método</th>
                <th>Status</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody id="tabelaPagamentos"></tbody>
          </table>
        </section>
      </main>
      <footer class="footer">© 2026 Reembolso Fácil — DevFinance | P2 — Aplicação Web Dinâmica</footer>
    </div>
  </div>
</body>
</html>

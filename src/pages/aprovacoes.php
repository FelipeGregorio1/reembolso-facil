<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reembolso Fácil — Aprovações</title>
  <link rel="stylesheet" href="../assets/global.css">
  <link rel="stylesheet" href="../assets/base.css">
  <link rel="stylesheet" href="../assets/aprovacoes.css">
  <script src="../assets/script.js" defer></script>
</head>
<header class="top-navbar">
  <nav class="navbar-center">
    <a href="home.php" class="brand"><img src="Logo_ReembolsoFacil.png" alt="Reembolso Fácil" class="brand-logo"></a>
    <button class="navbar-toggle" id="navToggle" onclick="toggleMenu()" aria-label="Menu"></button>
    <a href="home.php" class="nav-link"><span>Home</span></a>
    <a href="cadastros.php" class="nav-link"><span>Cadastros</span></a>
    <a href="solicitacoes.php" class="nav-link"><span>Solicitações</span></a>
    <a href="aprovacoes.php" class="nav-link active"><span>Aprovações</span></a>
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
<body data-page="aprovacoes">
  <div class="app-layout">
    <div class="main">
      <main class="content">
        <section class="page-header">
          <h1>Aprovações</h1>
          <p>Analise e aprove solicitações de reembolso</p>
        </section>

        <section class="approval-summary">
          <div class="summary-card"><small>Aguardando Aprovação</small><h2 class="summary-orange">0</h2></div>
          <div class="summary-card"><small>Valor Total Pendente</small><h2 class="summary-green">R$ 0,00</h2></div>
          <div class="summary-card"><small>Aprovadas Hoje</small><h2 class="summary-blue">0</h2></div>
        </section>

        <section class="approval-list" id="listaAprovacoes"></section>

        <section class="approval-history">
          <div class="history-header">Histórico de Aprovações Recentes</div>
          <div id="listaHistorico"></div>
        </section>
      </main>
      <footer class="footer">© 2026 Reembolso Fácil — DevFinance | P2 — Aplicação Web Dinâmica</footer>
    </div>
  </div>

  <!-- MODAL APROVAR -->
  <div class="modal-overlay" id="modalAprovar">
    <div class="approval-modal-box">
      <div class="modal-header">
        <div><h3>Aprovar Solicitação</h3><p>Confirme a aprovação desta solicitação</p></div>
        <button class="modal-close" onclick="fecharModal('modalAprovar')">×</button>
      </div>
      <div class="approval-modal-content">
        <div class="approval-info-box"></div>
        <label>Observações (opcional)</label>
        <textarea placeholder="Adicione observações sobre a aprovação..."></textarea>
        <button class="confirm-approve-btn" onclick="confirmarAprovacao()">Confirmar Aprovação</button>
      </div>
    </div>
  </div>

  <!-- MODAL REJEITAR -->
  <div class="modal-overlay" id="modalRejeitar">
    <div class="approval-modal-box">
      <div class="modal-header">
        <div><h3>Rejeitar Solicitação</h3><p>Informe o motivo da rejeição</p></div>
        <button class="modal-close" onclick="fecharModal('modalRejeitar')">×</button>
      </div>
      <div class="approval-modal-content">
        <div class="approval-info-box"></div>
        <label>Justificativa *</label>
        <textarea placeholder="Informe o motivo da rejeição..."></textarea>
        <button class="confirm-reject-btn" onclick="confirmarRejeicao()">Confirmar Rejeição</button>
      </div>
    </div>
  </div>
</body>
</html>

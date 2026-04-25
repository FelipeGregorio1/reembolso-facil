<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reembolso Fácil — Meu Painel</title>
  <link rel="stylesheet" href="../assets/global.css">
  <link rel="stylesheet" href="../assets/base.css">
  <link rel="stylesheet" href="../assets/home.css">
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
  <script src="../assets/script.js" defer></script>
</head>
<header class="top-navbar">
  <nav class="navbar-center">
    <a href="home-funcionario.php" class="brand">
      <img src="Logo_ReembolsoFacil.png" alt="Reembolso Fácil" class="brand-logo">
    </a>
    <button class="navbar-toggle" id="navToggle" onclick="toggleMenu()" aria-label="Menu"></button>
    <a href="home-funcionario.php" class="nav-link active"><span>Home</span></a>
    <a href="minhas-solicitacoes.php" class="nav-link"><span>Minhas Solicitações</span></a>
    <div class="navbar-right">
      <div class="navbar-user">
        <span class="user-icon">◌</span>
        <div class="user-info"><strong>—</strong><small>—</small></div>
      </div>
      <button class="logout-link" onclick="logout()">Sair</button>
    </div>
  </nav>
</header>
<body data-page="home-funcionario">
<div class="app-layout">
  <div class="main">
    <main class="content">

      <div class="header">
        <div>
          <h1>Meu Painel</h1>
          <p>Acompanhe suas solicitações de reembolso</p>
        </div>
        <a href="minhas-solicitacoes.php" class="primary-btn">+ Nova Solicitação</a>
      </div>

      <section class="cards">
        <div class="card sol-resumo-card"><p>Minhas Solicitações</p><h2>0</h2></div>
        <div class="card sol-resumo-card"><p>Valor Total</p><h2>R$ 0</h2></div>
        <div class="card sol-resumo-card"><p>Aprovadas</p><h2>0</h2></div>
        <div class="card sol-resumo-card"><p>Pendentes</p><h2>0</h2></div>
      </section>

      <section class="grid">
        <div class="box" style="height:280px;">
          <h3>Meus Reembolsos por Mês</h3>
          <div style="position:relative;height:220px;"><canvas id="graficoLinha"></canvas></div>
        </div>
        <div class="box" style="height:280px;">
          <h3>Reembolsos por Categoria</h3>
          <div style="position:relative;height:220px;"><canvas id="graficoBarra"></canvas></div>
        </div>
      </section>

      <section class="grid">
        <div class="box" style="height:280px;">
          <h3>Distribuição por Status</h3>
          <div style="position:relative;height:220px;"><canvas id="graficoPizza"></canvas></div>
        </div>
        <div class="box" style="height:280px;">
          <h3>Minhas Últimas Solicitações</h3>
          <ul class="atividades" id="ultimasSolicitacoes"></ul>
        </div>
      </section>

      <section class="cards destaque-row">
        <div class="card destaque sol-destaque-card"><p>Taxa de Aprovação</p><h2>—</h2></div>
        <div class="card destaque sol-destaque-card"><p>Valor Pendente</p><h2>—</h2></div>
        <div class="card destaque sol-destaque-card"><p>Ticket Médio</p><h2>—</h2></div>
      </section>

    </main>
    <footer class="footer">© 2026 Reembolso Fácil — DevFinance | P2 — Aplicação Web Dinâmica</footer>
  </div>
</div>
</body>
</html>

<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reembolso Fácil — Dashboard</title>
  <link rel="stylesheet" href="../assets/global.css">
  <link rel="stylesheet" href="../assets/base.css">
  <link rel="stylesheet" href="../assets/home.css">
  <script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.0/dist/chart.umd.min.js"></script>
  <script src="../assets/script.js" defer></script>
  <script>
    // Redireciona funcionário para sua home antes do DOMContentLoaded
    (function() {
      try {
        var u = JSON.parse(localStorage.getItem("rf_usuario"));
        if (u && u.tipo === "funcionario") window.location.replace("home-funcionario.html");
      } catch(e) {}
    })();
  </script>
</head>
<header class="top-navbar">
  <nav class="navbar-center">
    <a href="home.php" class="brand">
      <img src="Logo_ReembolsoFacil.png" alt="Reembolso Fácil" class="brand-logo">
    </a>
    <button class="navbar-toggle" id="navToggle" onclick="toggleMenu()" aria-label="Menu"><span></span><span></span><span></span></button>

    <a href="home.php" class="nav-link active"><span>Home</span></a>
    <a href="cadastros.php" class="nav-link"><span>Cadastros</span></a>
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
<body data-page="home">
<div class="app-layout">
  <div class="main">
    <main class="content">

      <div class="header">
        <div>
          <h1>Dashboard</h1>
          <p>Visão geral do sistema de reembolsos</p>
        </div>
      </div>

      <section class="cards">
        <div class="card sol-resumo-card"><p>Total Solicitações</p><h2>0</h2></div>
        <div class="card sol-resumo-card"><p>Valor Total</p><h2>R$ 0</h2></div>
        <div class="card sol-resumo-card"><p>Aprovadas</p><h2>0</h2></div>
        <div class="card sol-resumo-card"><p>Pendentes</p><h2>0</h2></div>
      </section>

      <section class="grid">
        <div class="box" style="height:280px;">
          <h3>Reembolsos por Mês</h3>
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
          <h3>Atividades Recentes</h3>
          <ul class="atividades"></ul>
        </div>
      </section>

      <section class="cards destaque-row">
        <div class="card destaque sol-destaque-card"><p>Taxa de Aprovação</p><h2>—</h2></div>
        <div class="card destaque sol-destaque-card"><p>Tempo Médio</p><h2>—</h2></div>
        <div class="card destaque sol-destaque-card"><p>Ticket Médio</p><h2>—</h2></div>
      </section>

    </main>
    <footer class="footer">© 2026 Reembolso Fácil — DevFinance | P2 — Aplicação Web Dinâmica</footer>
  </div>
</div>
</body>
</html>

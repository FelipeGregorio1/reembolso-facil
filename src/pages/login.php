<!DOCTYPE html>
<html lang="pt-br">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Reembolso Fácil — Login</title>
  <link rel="stylesheet" href="../assets/login.css">
  <script src="../assets/script.js" defer></script>
</head>
<body data-page="login">

  <div class="login-wrapper">

    <div class="login-brand">
      <img src="Logo_ReembolsoFacil.png" alt="Reembolso Fácil" class="logo">
      <p class="login-tagline">Sistema de Gestão de Reembolsos — DevFinance</p>
    </div>

    <div class="login-card">

      <div class="login-card-header">
        <h2>Bem-vindo!</h2>
        <p>Selecione seu tipo de acesso e faça login</p>
      </div>

      <!-- Seleção de perfil -->
      <div class="acessos">
        <div class="box" data-tipo="funcionario">
          <span class="check">✔</span>
          <div class="icon">👤</div>
          <h3>Funcionário</h3>
          <p>Criar e acompanhar solicitações</p>
        </div>
        <div class="box" data-tipo="aprovador">
          <span class="check">✔</span>
          <div class="icon">🛡️</div>
          <h3>Aprovador</h3>
          <p>Analisar e processar pagamentos</p>
        </div>
      </div>

      <!-- Campos de login -->
      <div class="login-fields">

        <div class="input-group">
          <label for="inputNome">Nome Completo</label>
          <input id="inputNome" type="text" placeholder="Digite seu nome completo" autocomplete="off">
        </div>

        <div class="input-group">
          <label for="inputSenha">Senha</label>
          <div class="password-wrapper">
            <input id="inputSenha" type="password" placeholder="Digite sua senha" autocomplete="off">
            <button type="button" class="toggle-senha" id="toggleSenha" aria-label="Mostrar senha">
              <svg id="iconOlho" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
                <circle cx="12" cy="12" r="3"/>
              </svg>
            </button>
          </div>
          <span class="input-error" id="erroSenha"></span>
        </div>

      </div>

      <button id="btnAcessar">Acessar Sistema</button>

      <!-- Credenciais de demo -->
      <div class="login-hint">
        <p>🔑 <strong>Credenciais de demonstração</strong></p>
        <p>Aprovador: qualquer nome · senha <code>admin123</code></p>
        <p>Funcionário: qualquer nome · qualquer senha (mín. 6 caracteres)</p>
      </div>

    </div>

  </div>

</body>
</html>

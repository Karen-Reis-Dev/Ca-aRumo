/* =========================================================
   Caça Rumo — Interações do site
   1. Menu responsivo
   2. Validação do formulário de inscrição
   3. Validação do formulário de contato
   4. Filtro da programação
   5. Destaque do link ativo no menu
   ========================================================= */

   document.addEventListener("DOMContentLoaded", () => {
    initMenu();
    initInscricao();
    initContato();
    initFiltroProgramacao();
    initLinkAtivo();
  });
  
  /* ---------- 1. MENU RESPONSIVO ---------- */
  function initMenu() {
    const toggle = document.getElementById("navToggle");
    const nav = document.getElementById("nav");
    if (!toggle || !nav) return;
  
    toggle.addEventListener("click", () => {
      const aberto = nav.classList.toggle("is-open");
      toggle.classList.toggle("is-active", aberto);
      toggle.setAttribute("aria-expanded", String(aberto));
      toggle.setAttribute("aria-label", aberto ? "Fechar menu" : "Abrir menu");
    });
  
    // Fecha o menu ao clicar em um link (mobile)
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        toggle.classList.remove("is-active");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }
  
  /* ---------- VALIDAÇÕES AUXILIARES ---------- */
  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  
  function mostrarErro(input, mensagem) {
    input.classList.add("is-invalid");
    const campoErro = document.querySelector(`[data-error-for="${input.id}"]`);
    if (campoErro) campoErro.textContent = mensagem;
  }
  
  function limparErro(input) {
    input.classList.remove("is-invalid");
    const campoErro = document.querySelector(`[data-error-for="${input.id}"]`);
    if (campoErro) campoErro.textContent = "";
  }
  
  function validarNome(input) {
    const valor = input.value.trim();
    if (valor.length < 3) {
      mostrarErro(input, "Informe seu nome completo (mínimo 3 caracteres).");
      return false;
    }
    limparErro(input);
    return true;
  }
  
  function validarEmail(input) {
    const valor = input.value.trim();
    if (!EMAIL_REGEX.test(valor)) {
      mostrarErro(input, "Informe um e-mail válido.");
      return false;
    }
    limparErro(input);
    return true;
  }
  
  function validarSelect(input, mensagem) {
    if (!input.value) {
      mostrarErro(input, mensagem);
      return false;
    }
    limparErro(input);
    return true;
  }
  
  function validarMensagem(input) {
    if (input.value.trim().length < 10) {
      mostrarErro(input, "Escreva uma mensagem com pelo menos 10 caracteres.");
      return false;
    }
    limparErro(input);
    return true;
  }
  
  /* ---------- 2. FORMULÁRIO DE INSCRIÇÃO ---------- */
  function initInscricao() {
    const form = document.getElementById("formInscricao");
    const feedback = document.getElementById("feedbackInscricao");
    if (!form) return;
  
    const nome = form.querySelector("#nome");
    const email = form.querySelector("#email");
    const curso = form.querySelector("#curso");
    const termos = form.querySelector("#termos");
  
    // Validação em tempo real
    nome.addEventListener("blur", () => validarNome(nome));
    email.addEventListener("blur", () => validarEmail(email));
    curso.addEventListener("change", () => validarSelect(curso, "Selecione uma área de interesse."));
  
    form.addEventListener("submit", (evento) => {
      evento.preventDefault();
  
      let valido = true;
      if (!validarNome(nome)) valido = false;
      if (!validarEmail(email)) valido = false;
      if (!validarSelect(curso, "Selecione uma área de interesse.")) valido = false;
  
      if (!termos.checked) {
        mostrarErro(termos, "É necessário aceitar os termos para continuar.");
        valido = false;
      } else {
        limparErro(termos);
      }
  
      if (!valido) {
        feedback.textContent = "Por favor, corrija os campos destacados.";
        feedback.className = "form__feedback is-error";
        return;
      }
  
      // Simulação de envio (armazenando no navegador)
      const inscricao = {
        nome: nome.value.trim(),
        email: email.value.trim(),
        curso: curso.value,
        telefone: form.querySelector("#telefone").value.trim(),
        data: new Date().toISOString()
      };
  
      const inscricoes = JSON.parse(localStorage.getItem("cacarumo_inscricoes") || "[]");
      inscricoes.push(inscricao);
      localStorage.setItem("cacarumo_inscricoes", JSON.stringify(inscricoes));
  
      feedback.textContent = `Inscrição de ${inscricao.nome} realizada com sucesso! Enviamos os detalhes para ${inscricao.email}.`;
      feedback.className = "form__feedback is-success";
      form.reset();
  
      // Limpa mensagens de erro após o reset
      [nome, email, curso, termos].forEach(limparErro);
    });
  }
  
  /* ---------- 3. FORMULÁRIO DE CONTATO ---------- */
  function initContato() {
    const form = document.getElementById("formContato");
    const feedback = document.getElementById("feedbackContato");
    if (!form) return;
  
    const nome = form.querySelector("#cNome");
    const email = form.querySelector("#cEmail");
    const assunto = form.querySelector("#cAssunto");
    const mensagem = form.querySelector("#cMensagem");
  
    nome.addEventListener("blur", () => validarNome(nome));
    email.addEventListener("blur", () => validarEmail(email));
    assunto.addEventListener("change", () => validarSelect(assunto, "Selecione um assunto."));
    mensagem.addEventListener("blur", () => validarMensagem(mensagem));
  
    form.addEventListener("submit", (evento) => {
      evento.preventDefault();
  
      let valido = true;
      if (!validarNome(nome)) valido = false;
      if (!validarEmail(email)) valido = false;
      if (!validarSelect(assunto, "Selecione um assunto.")) valido = false;
      if (!validarMensagem(mensagem)) valido = false;
  
      if (!valido) {
        feedback.textContent = "Por favor, corrija os campos destacados.";
        feedback.className = "form__feedback is-error";
        return;
      }
  
      feedback.textContent = `Mensagem enviada com sucesso, ${nome.value.trim()}! Responderemos em breve no e-mail ${email.value.trim()}.`;
      feedback.className = "form__feedback is-success";
      form.reset();
      [nome, email, assunto, mensagem].forEach(limparErro);
    });
  }
  
  /* ---------- 4. FILTRO DA PROGRAMAÇÃO ---------- */
  function initFiltroProgramacao() {
    const filtros = document.querySelectorAll(".filter");
    const itens = document.querySelectorAll(".timeline__item");
    const vazio = document.getElementById("timelineEmpty");
    if (!filtros.length || !itens.length) return;
  
    filtros.forEach((filtro) => {
      filtro.addEventListener("click", () => {
        const area = filtro.dataset.filter;
  
        filtros.forEach((f) => f.classList.remove("is-active"));
        filtro.classList.add("is-active");
  
        let visiveis = 0;
  
        itens.forEach((item) => {
          const itemArea = item.dataset.area;
          const mostrar = area === "todos" || itemArea === area || itemArea === "todos";
          item.style.display = mostrar ? "" : "none";
          if (mostrar) visiveis++;
        });
  
        // Oculta dias que ficaram sem itens visíveis
        document.querySelectorAll(".timeline__day").forEach((dia) => {
          const temVisivel = Array.from(dia.querySelectorAll(".timeline__item"))
            .some((item) => item.style.display !== "none");
          dia.style.display = temVisivel ? "" : "none";
        });
  
        if (vazio) vazio.hidden = visiveis > 0;
      });
    });
  }
  
  /* ---------- 5. LINK ATIVO NO MENU (por página) ---------- */
  function initLinkAtivo() {
    const paginaAtual = window.location.pathname.split("/").pop() || "index.html";
  
    document.querySelectorAll(".nav__link").forEach((link) => {
      const href = link.getAttribute("href") || "";
      // Remove âncoras para comparar apenas o arquivo
      const arquivo = href.split("#")[0];
  
      if (arquivo === paginaAtual && !link.classList.contains("is-active")) {
        link.classList.add("is-active");
      }
    });
  
    // Em páginas internas, garante que links de âncora da home não fiquem ativos
    if (paginaAtual !== "index.html" && paginaAtual !== "") {
      document.querySelectorAll(".nav__link").forEach((link) => {
        const href = link.getAttribute("href") || "";
        if (href.includes("#")) link.classList.remove("is-active");
      });
    }
  }
  // Lista onde ficam os pacientes já cadastrados
  const pacientes = [];

  const formulario = document.getElementById("formulario-hospital");
  const mensagemErro = document.getElementById("mensagem-erro");
  const secaoResultado = document.getElementById("resultado");
  const resumo = document.getElementById("resumo");
  const saidaObjeto = document.getElementById("saida-objeto");

  // Transforma os campos do formulário em um objeto
  function formularioParaObjeto(form) {
    const dados = new FormData(form);
    const objeto = {};

    for (const [campo, valor] of dados.entries()) {
      if (campo === "habitos") {
        // checkbox com vários valores vira um array
        if (!objeto.habitos) objeto.habitos = [];
        objeto.habitos.push(valor);
      } else {
        objeto[campo] = valor.trim();
      }
    }

    if (!objeto.habitos) objeto.habitos = [];
    objeto.termo = form.termo.checked;
    objeto.dataCadastro = new Date().toLocaleString("pt-BR");
    return objeto;
  }

  // Validação simples dos campos obrigatórios
  function validar(form) {
    const faltando = [];
    form.querySelectorAll("[required]").forEach(function (campo) {
      if (!campo.value.trim()) faltando.push(campo.closest("label").firstChild.textContent.trim());
    });
    if (!form.querySelector('input[name="sexo"]:checked')) faltando.push("Sexo *");
    if (!form.termo.checked) faltando.push("Declaração de veracidade *");
    return faltando;
  }

  // EVENTLISTENER 1: envio do formulário
  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const faltando = validar(formulario);
    if (faltando.length > 0) {
      mensagemErro.textContent = "Preencha os campos obrigatórios: " + faltando.join(", ") + ".";
      secaoResultado.style.display = "none";
      return;
    }
    mensagemErro.textContent = "";

    const paciente = formularioParaObjeto(formulario);
    pacientes.push(paciente);

    console.log("Paciente cadastrado:", paciente);
    console.log("Total de pacientes:", pacientes.length);

    resumo.textContent = paciente.nome + " foi cadastrado(a) em " + paciente.dataCadastro +
      ". Total de pacientes nesta sessão: " + pacientes.length + ".";
    saidaObjeto.textContent = JSON.stringify(paciente, null, 2);
    secaoResultado.style.display = "block";
    secaoResultado.scrollIntoView({ behavior: "smooth" });
  });

  // EVENTLISTENER 2: limpar o formulário também esconde o resultado
  formulario.addEventListener("reset", function () {
    mensagemErro.textContent = "";
    secaoResultado.style.display = "none";
  });

  // EVENTLISTENER 3: máscara de CPF enquanto digita
  formulario.cpf.addEventListener("input", function () {
    let v = this.value.replace(/\D/g, "").slice(0, 11);
    v = v.replace(/(\d{3})(\d)/, "$1.$2");
    v = v.replace(/(\d{3})(\d)/, "$1.$2");
    v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2");
    this.value = v;
  });

  // EVENTLISTENER 4: máscara de CEP
  formulario.cep.addEventListener("input", function () {
    let v = this.value.replace(/\D/g, "").slice(0, 8);
    this.value = v.replace(/(\d{5})(\d)/, "$1-$2");
  });

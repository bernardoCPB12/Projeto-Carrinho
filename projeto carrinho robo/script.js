if (window.location.pathname.includes("dashboard") || window.location.pathname.includes("robos") || window.location.pathname.includes("controle")) {
    if (localStorage.getItem("logado") !== "true") {
        window.location.href = "login.html";
    }
}


function mostrarErro(msg, input = null) {
    const erro = document.getElementById("erroMsg") || document.getElementById("msgCadastro") || document.getElementById("msgRobo");

    if (erro) {
        erro.style.display = "block";
        erro.innerText = msg;
    }

    if (input) input.classList.add("input-erro");
}

function limparErro() {
    document.querySelectorAll("input").forEach(i => i.classList.remove("input-erro"));

    const erro = document.getElementById("erroMsg") || document.getElementById("msgCadastro") || document.getElementById("msgRobo");
    if (erro) {
        erro.style.display = "none";
        erro.innerText = "";
    }
}


const loginBtn = document.getElementById("loginBtn");

if (loginBtn) {
    loginBtn.addEventListener("click", () => {
        const userInput = document.getElementById("user");
        const passInput = document.getElementById("pass");

        const user = userInput.value.trim();
        const pass = passInput.value.trim();

        limparErro();

        if (user.length < 3) return mostrarErro("Usuário inválido", userInput);
        if (pass.length < 6) return mostrarErro("Senha inválida", passInput);

        const dados = JSON.parse(localStorage.getItem(user));

        if (dados && dados.senha === pass) {
            localStorage.setItem("logado", "true");
            window.location.href = "dashboard.html";
        } else {
            mostrarErro("Usuário ou senha incorretos");
        }
    });
}


function cadastrar() {
    const userInput = document.getElementById("newUser");
    const passInput = document.getElementById("newPass");

    const user = userInput.value.trim();
    const pass = passInput.value.trim();

    limparErro();

    if (user.length < 3) return mostrarErro("Usuário inválido", userInput);
    if (pass.length < 6) return mostrarErro("Senha curta", passInput);
    if (localStorage.getItem(user)) return mostrarErro("Usuário já existe");

    localStorage.setItem(user, JSON.stringify({ usuario: user, senha: pass }));

    const msg = document.getElementById("msgCadastro");
    msg.style.display = "block";
    msg.style.color = "#22c55e";
    msg.innerText = "Conta criada!";

    setTimeout(() => window.location.href = "login.html", 1500);
}


document.addEventListener("DOMContentLoaded", () => carregarRobos());

function cadastrarRobo() {
    const nome = document.getElementById("nomeRobo").value.trim();
    const ip = document.getElementById("ipRobo").value.trim();
    const msg = document.getElementById("msgRobo");

    msg.style.display = "block";

    if (!nome || !ip) return msg.innerText = "Preencha todos os campos";

    const robos = JSON.parse(localStorage.getItem("robos")) || [];
    robos.push({ nome, ip });

    localStorage.setItem("robos", JSON.stringify(robos));

    msg.style.color = "#22c55e";
    msg.innerText = "Robô cadastrado!";

    document.getElementById("nomeRobo").value = "";
    document.getElementById("ipRobo").value = "";

    carregarRobos();
}

function carregarRobos() {
    const lista = document.getElementById("listaRobos");
    if (!lista) return;

    lista.innerHTML = "";

    const robos = JSON.parse(localStorage.getItem("robos")) || [];

    robos.forEach(robo => {
        const item = document.createElement("div");
        item.className = "item";

        item.innerHTML = `
            <span>${robo.nome} (${robo.ip})</span>
            <a class="Controle" href="controle.html?ip=${robo.ip}">Controlar</a>
        `;

        lista.appendChild(item);
    });
}


const params = new URLSearchParams(window.location.search);
const ip = params.get("ip");
const info = document.getElementById("infoRobo");

if (info && ip) {
    info.innerText = "Conectado ao robô: " + ip;
}


function logout() {
    if (confirm("Tem certeza que deseja sair?")) {
        localStorage.removeItem("logado");
        window.location.href = "login.html";
    }
}
function pararRobo() {
    alert("Robô parado!");

  }
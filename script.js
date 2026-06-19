const toggleSenha = document.getElementById("toggleSenha");
const senha = document.getElementById("senha");

toggleSenha.addEventListener("click", () => {

    if (senha.type === "password") {
        senha.type = "text";
    } else {
        senha.type = "password";
    }

});

function fazerLogin() {

    const usuario = document.getElementById("usuario").value;
    const senhaValor = document.getElementById("senha").value;
    const mensagem = document.getElementById("mensagem");

    if (usuario === "admin" && senhaValor === "1234") {

        mensagem.style.color = "#22c55e";
        mensagem.textContent = "Login realizado com sucesso!";

    } else {

        mensagem.style.color = "#ef4444";
        mensagem.textContent = "Usuário ou senha incorretos!";

        document.querySelector(".login-box").animate(
            [
                { transform: "translateX(0)" },
                { transform: "translateX(-8px)" },
                { transform: "translateX(8px)" },
                { transform: "translateX(0)" }
            ],
            {
                duration: 300
            }
        );
    }
}

document.addEventListener("keypress", function(event){

    if(event.key === "Enter"){
        fazerLogin();
    }

});

// ========================
// CADASTRO
// ========================

function cadastrarMotorista(){

    const nome = document.getElementById("nome");
    const cpf = document.getElementById("cpf");
    const telefone = document.getElementById("telefone");
    const placa = document.getElementById("placa");
    const ano = document.getElementById("ano");

    if(!nome || !cpf || !placa){

        return;

    }

    if(nome.value.trim() === ""){

        alert("Informe o nome do motorista.");
        nome.focus();
        return;

    }

    if(cpf.value.length !== 11){

        alert("CPF inválido. Deve conter 11 números.");
        cpf.focus();
        return;

    }

    if(telefone.value.length < 14){

        alert("Telefone inválido.");
        telefone.focus();
        return;

    }

    if(placa.value.trim() === ""){

        alert("Informe a placa.");
        placa.focus();
        return;

    }

    if(
        ano.value !== "" &&
        (
            ano.value < 1990 ||
            ano.value > 2035
        )
    ){

        alert("Ano inválido.");
        ano.focus();
        return;

    }

    alert("✅ Motorista cadastrado com sucesso!");

    document.querySelector("form").reset();

}

// ========================
// BOTÃO CANCELAR
// ========================

const cancelar = document.querySelector(".cancelar");

if(cancelar){

    cancelar.addEventListener("click", () => {

        if(confirm("Deseja cancelar o cadastro?")){

            document.querySelector("form").reset();

        }

    });

}
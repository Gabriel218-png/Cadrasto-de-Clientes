let linhaEmEdicao = null;

function cadastrar() {
    const inputNome = document.getElementById("nome");
    const inputContato = document.getElementById("contato");
    const botao = document.querySelector("button[onclick='cadastrar()']");

    const nome = inputNome.value.trim();
    const contato = inputContato.value.trim();

    if (nome === "" || contato === "") {
        alert("Por favor, preencha o nome e o contato do cliente.");
        return;
    }

    if (linhaEmEdicao) {

        linhaEmEdicao.cells[0].innerText = nome;
        linhaEmEdicao.cells[1].innerText = contato;
        
        linhaEmEdicao = null;
        botao.innerText = "Cadastrar Cliente";
    } else {
     
        const tabela = document.getElementById("tabela");
        const novaLinha = tabela.insertRow(-1);

        const celulaNome = novaLinha.insertCell(0);
        const celulaContato = novaLinha.insertCell(1);
        const celulaAcoes = novaLinha.insertCell(2);

        celulaNome.innerText = nome;
        celulaContato.innerText = contato;
        celulaAcoes.innerHTML = `
            <button onclick="editar(this)">Editar</button>
            <button onclick="excluir(this)">Excluir</button>
        `;
    }

    inputNome.value = "";
    inputContato.value = "";
    inputNome.focus();
}

function editar(botao) {
    linhaEmEdicao = botao.parentNode.parentNode;

    document.getElementById("nome").value = linhaEmEdicao.cells[0].innerText;
    document.getElementById("contato").value = linhaEmEdicao.cells[1].innerText;

    document.querySelector("button[onclick='cadastrar()']").innerText = "Salvar Alterações";
}

function excluir(botao) {
    if (confirm("Tem certeza que deseja excluir este cliente?")) {
        const linha = botao.parentNode.parentNode;
        linha.remove();

        if (linha === linhaEmEdicao) {
            linhaEmEdicao = null;
            document.getElementById("nome").value = "";
            document.getElementById("contato").value = "";
            document.querySelector("button[onclick='cadastrar()']").innerText = "Cadastrar Cliente";
        }
    }
}

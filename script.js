const enderecoBaseDaApi = "http://localhost:3000";

function enviarTarefa() {
    const tituloDaTarefa = document.getElementById("input-tarefa").value;

    fetch(enderecoBaseDaApi + "/tarefas", {
        method: "POST",
        headers: {"Content-Type": "application/json"},//Corpo JSON
        body: JSON.stringify({titulo: tituloDaTarefa})
    }).then(function(resposta) {
        return resposta.json();
    }); 
}
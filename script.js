function salvar() {
    const dados = {
        q1: document.getElementById("q1").value,
        q2: document.getElementById("q2").value,
        q3: document.getElementById("q3").value,
        q4: document.getElementById("q4").value,
        q5: document.getElementById("q5").value,
        q6: document.getElementById("q6").value
    };

    localStorage.setItem("projetoVida", JSON.stringify(dados));
    alert("Salvo com sucesso!");
}

function carregar() {
    const dados = JSON.parse(localStorage.getItem("projetoVida"));
    if (!dados) return;

    document.getElementById("q1").value = dados.q1 || "";
    document.getElementById("q2").value = dados.q2 || "";
    document.getElementById("q3").value = dados.q3 || "";
    document.getElementById("q4").value = dados.q4 || "";
    document.getElementById("q5").value = dados.q5 || "";
    document.getElementById("q6").value = dados.q6 || "";
}

function exportar() {
    const dados = localStorage.getItem("projetoVida");
    const blob = new Blob([dados], { type: "application/json" });
    const link = document.createElement("a");

    link.href = URL.createObjectURL(blob);
    link.download = "backup_projeto_vida.json";
    link.click();
}

function importar(event) {
    const file = event.target.files[0];
    const reader = new FileReader();

    reader.onload = function(e) {
        localStorage.setItem("projetoVida", e.target.result);
        carregar();
    };

    reader.readAsText(file);
}

window.onload = carregar;
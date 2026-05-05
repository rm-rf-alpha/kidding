function performSearch() {
    const query = document.getElementById('search-input').value;
    
    // Esconde a busca e mostra os resultados
    document.getElementById('search-page').style.display = 'none';
    document.getElementById('results-page').style.display = 'block';
    
    // Atualiza o mini input de busca com o que foi digitado
    if(query) {
        document.getElementById('search-input-mini').value = query;
    }
}

// Permitir apertar Enter no teclado
document.getElementById('search-input').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        performSearch();
    }
});

// Adicione isso ao final do seu script.js
document.querySelectorAll('.result a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        alert("Ops! Este link só abre se você estiver conectado de uma rede doméstica com Wi-Fi de alta velocidade e silêncio absoluto.");
    });
});
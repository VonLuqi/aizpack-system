const carregarHTML = (url, elementId) => {
    fetch(url)
        .then(response => {
            if (!response.ok) {
                throw new Error('Não foi possível carregar o arquivo: ' + response.statusText)
            }
            return response.text()
        })

        .then(data => {
            const elemento = document.getElementById(elementId)
            if (elemento) {
                elemento.outerHTML = data
            } else {
                console.error('Elemento com ID ' + elementId + ' não foi encontrado.')
            }
        })

        .catch(error => {
            console.error('Erro ao carregar o HTML:', error)
        })
}

document.addEventListener('DOMContentLoaded', () => {
    carregarHTML('./Assets/parts/header.html', 'header-placeholder');
    
    carregarHTML('./Assets/parts/aside.html', 'aside-placeholder');

    carregarHTML('./Assets/parts/footer.html', 'footer-placeholder');
})
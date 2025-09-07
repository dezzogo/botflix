const moodTextArea = document.querySelector('#mood-textarea');
const searchButton = document.querySelector('#search-button');

document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
});

function setupEventListeners() {

    moodTextArea.addEventListener('keypress', (event) => {
        if(event.key === 'Enter' && !event.shiftkey){
            event.preventDefault();
            handleSearch();
        }
    })

    searchButton.addEventListener('click', handleSearch);
}

async function handleSearch() {
    const mood = moodTextArea.value.trim();

    if(!mood) {
        alert('Preencha o campo de humor');
        return;
    }

    const response = await fetch('https://dezzogo.app.n8n.cloud/webhook/botflix', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({userPrompt: mood})
    });

    const data = await response.json();
    console.log(data);
    const movie = data.results[0]
    const posterUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`

    if (data && data.results.length > 0)  {
        const resultsDiv = document.querySelector('#results');
        const moviesGrid = document.querySelector('#movies-grid');

        resultsDiv.classList.add("show");
        moviesGrid.innerHTML = '';
    }
}
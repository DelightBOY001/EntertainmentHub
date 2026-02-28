document.addEventListener("DOMContentLoaded", () => {
    
    // --- LOGIC FOR EXPLORE PAGE ---
    const resultsGrid = document.getElementById('resultsGrid');
    if (resultsGrid) {
        const searchInput = document.getElementById('searchInput');
        const noResults = document.getElementById('noResults');
        
        // Initial render
        renderCards(contentData);

        // Event Listeners
        searchInput.addEventListener('input', filterContent);
        document.querySelectorAll('#genreContainer input').forEach(box => {
            box.addEventListener('change', filterContent);
        });
        document.querySelectorAll('input[name="contentType"]').forEach(radio => {
            radio.addEventListener('change', filterContent);
        });

        function filterContent() {
            const searchTerm = searchInput.value.toLowerCase();
            const checkedGenres = Array.from(document.querySelectorAll('#genreContainer input:checked')).map(cb => cb.value);
            const selectedType = document.querySelector('input[name="contentType"]:checked').value;

            const filteredData = contentData.filter(item => {
                const matchesSearch = item.title.toLowerCase().includes(searchTerm) || 
                                      item.genres.some(g => g.toLowerCase().includes(searchTerm));
                const matchesType = selectedType === "All" || item.type === selectedType;
                const matchesGenre = checkedGenres.length === 0 || item.genres.some(g => checkedGenres.includes(g));

                return matchesSearch && matchesType && matchesGenre;
            });

            renderCards(filteredData);
        }

        function renderCards(data) {
            resultsGrid.innerHTML = ''; 

            if (data.length === 0) {
                noResults.classList.remove('hidden');
            } else {
                noResults.classList.add('hidden');
                data.forEach(item => {
                    const card = document.createElement('div');
                    card.classList.add('card');
                    card.innerHTML = `
                        <a href="details.html?id=${item.id}" style="text-decoration: none; color: inherit; height: 100%; display: flex; flex-direction: column;">
                            <img src="${item.image}" alt="${item.title}" class="card-img" loading="lazy">
                            <div class="card-content">
                                <h3 class="card-title">${item.title}</h3>
                                <p class="card-desc">${item.description}</p>
                                <div class="card-footer">
                                    <span class="type">${item.type}</span>
                                    <span class="rating">⭐ ${item.rating}/10</span>
                                </div>
                            </div>
                        </a>
                    `;
                    resultsGrid.appendChild(card);
                });
            }
        }
    }

    // --- LOGIC FOR DETAILS PAGE ---
    const detailView = document.getElementById('singleDetailView');
    if (detailView) {
        const urlParams = new URLSearchParams(window.location.search);
        const itemId = parseInt(urlParams.get('id'));
        const item = contentData.find(d => d.id === itemId);

        if (item) {
            detailView.innerHTML = `
                <img src="${item.image}" alt="${item.title}" class="detail-image">
                <div class="detail-info">
                    <h1>${item.title}</h1>
                    <div class="badges" style="margin-bottom: 2rem; margin-top: 1rem;">
                        <span class="badge type-badge">${item.type}</span>
                        <span class="badge rating-badge">⭐ ${item.rating}/10</span>
                    </div>
                    <p class="genres-list" style="font-size: 1.1rem;"><strong>Genres:</strong> ${item.genres.join(', ')}</p>
                    <p class="description" style="font-size: 1.1rem; margin-top: 1rem;">${item.description}</p>
                </div>
            `;
        } else {
            detailView.innerHTML = `<h2>Movie not found. Please go back and try again.</h2>`;
        }
    }
});
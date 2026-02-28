// Hardcoded JSON Dataset (20 items across multiple genres and types)
const contentData = [
    { id: 1, title: "Attack on Titan", type: "Anime", genres: ["Action", "Fantasy", "Drama"], description: "Humanity fights for survival against giant humanoid creatures known as Titans in a walled city.", image: "https://picsum.photos/seed/aot/300/400", rating: 9.1 },
    { id: 2, title: "Death Note", type: "Anime", genres: ["Thriller", "Fantasy"], description: "A high school student discovers a supernatural notebook that allows him to kill anyone whose name he writes in it.", image: "https://picsum.photos/seed/deathnote/300/400", rating: 9.0 },
    { id: 3, title: "Jujutsu Kaisen", type: "Anime", genres: ["Action", "Fantasy", "Horror"], description: "A boy swallows a cursed talisman and becomes a curse himself, entering a school of shamans to locate the demon's other body parts.", image: "https://picsum.photos/seed/jjk/300/400", rating: 8.7 },
    { id: 4, title: "Spy x Family", type: "Anime", genres: ["Comedy", "Action"], description: "A spy on an undercover mission gets married and adopts a child as part of his cover. His wife and daughter have secrets of their own.", image: "https://picsum.photos/seed/spyxfamily/300/400", rating: 8.5 },
    { id: 5, title: "Inception", type: "Movie", genres: ["Sci-Fi", "Action", "Thriller"], description: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea.", image: "https://picsum.photos/seed/inception/300/400", rating: 8.8 },
    { id: 6, title: "The Dark Knight", type: "Movie", genres: ["Action", "Thriller", "Drama"], description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests.", image: "https://picsum.photos/seed/batman/300/400", rating: 9.0 },
    { id: 7, title: "The Conjuring", type: "Movie", genres: ["Horror", "Thriller"], description: "Paranormal investigators Ed and Lorraine Warren work to help a family terrorized by a dark presence in their farmhouse.", image: "https://picsum.photos/seed/conjuring/300/400", rating: 7.5 },
    { id: 8, title: "Superbad", type: "Movie", genres: ["Comedy"], description: "Two co-dependent high school seniors are forced to deal with separation anxiety after their plan to stage a booze-soaked party goes awry.", image: "https://picsum.photos/seed/superbad/300/400", rating: 7.6 },
    { id: 9, title: "The Notebook", type: "Movie", genres: ["Romance", "Drama"], description: "A poor yet passionate young man falls in love with a rich young woman, giving her a sense of freedom, but they are soon separated because of their social differences.", image: "https://picsum.photos/seed/notebook/300/400", rating: 7.8 },
    { id: 10, title: "Interstellar", type: "Movie", genres: ["Sci-Fi", "Adventure", "Drama"], description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.", image: "https://picsum.photos/seed/interstellar/300/400", rating: 8.7 },
    { id: 11, title: "Stranger Things", type: "Web Series", genres: ["Sci-Fi", "Horror", "Drama"], description: "When a young boy disappears, his mother, a police chief, and his friends must confront terrifying supernatural forces in order to get him back.", image: "https://picsum.photos/seed/strangerthings/300/400", rating: 8.7 },
    { id: 12, title: "Breaking Bad", type: "Web Series", genres: ["Drama", "Thriller"], description: "A chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine.", image: "https://picsum.photos/seed/breakingbad/300/400", rating: 9.5 },
    { id: 13, title: "The Office", type: "Web Series", genres: ["Comedy"], description: "A mockumentary on a group of typical office workers, where the workday consists of ego clashes, inappropriate behavior, and tedium.", image: "https://picsum.photos/seed/office/300/400", rating: 9.0 },
    { id: 14, title: "Game of Thrones", type: "Web Series", genres: ["Fantasy", "Action", "Drama"], description: "Nine noble families fight for control over the lands of Westeros, while an ancient enemy returns after being dormant for millennia.", image: "https://picsum.photos/seed/got/300/400", rating: 9.2 },
    { id: 15, title: "The Boys", type: "Web Series", genres: ["Action", "Sci-Fi", "Comedy"], description: "A group of vigilantes set out to take down corrupt superheroes who abuse their superpowers.", image: "https://picsum.photos/seed/boys/300/400", rating: 8.7 },
    { id: 16, title: "Your Name", type: "Anime", genres: ["Romance", "Drama", "Fantasy"], description: "Two teenagers share a profound, magical connection upon discovering they are swapping bodies.", image: "https://picsum.photos/seed/yourname/300/400", rating: 8.4 },
    { id: 17, title: "Spirited Away", type: "Anime", genres: ["Adventure", "Fantasy"], description: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits.", image: "https://picsum.photos/seed/spirited/300/400", rating: 8.6 },
    { id: 18, title: "Black Mirror", type: "Web Series", genres: ["Sci-Fi", "Thriller", "Drama"], description: "An anthology series exploring a twisted, high-tech multiverse where humanity's greatest innovations and darkest instincts collide.", image: "https://picsum.photos/seed/blackmirror/300/400", rating: 8.8 },
    { id: 19, title: "Haunting of Hill House", type: "Web Series", genres: ["Horror", "Drama"], description: "Flashes between past and present, a fractured family confronts haunting memories of their old home and the terrifying events that drove them from it.", image: "https://picsum.photos/seed/hillhouse/300/400", rating: 8.6 },
    { id: 20, title: "The Matrix", type: "Movie", genres: ["Sci-Fi", "Action"], description: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.", image: "https://picsum.photos/seed/matrix/300/400", rating: 8.7 }
];

// DOM Elements
const resultsGrid = document.getElementById('resultsGrid');
const noResults = document.getElementById('noResults');
const getRecommendationsBtn = document.getElementById('getRecommendationsBtn');
const searchInput = document.getElementById('searchInput');

// Modal Elements
const modal = document.getElementById('detailsModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const modalImg = document.getElementById('modalImg');
const modalTitle = document.getElementById('modalTitle');
const modalType = document.getElementById('modalType');
const modalRating = document.getElementById('modalRating');
const modalGenres = document.getElementById('modalGenres');
const modalDesc = document.getElementById('modalDesc');

// Initial Render
document.addEventListener("DOMContentLoaded", () => {
    renderCards(contentData); // Show all initially
});

// Event Listeners
getRecommendationsBtn.addEventListener('click', () => {
    filterContent();
    document.getElementById('recommendations').scrollIntoView({ behavior: 'smooth' });
});

searchInput.addEventListener('input', () => {
    filterContent();
});

// Filtering Logic
function filterContent() {
    const searchTerm = searchInput.value.toLowerCase();
    
    // Get checked genres
    const checkedGenres = Array.from(document.querySelectorAll('#genreContainer input:checked'))
                               .map(cb => cb.value);
    
    // Get selected type
    const selectedType = document.querySelector('input[name="contentType"]:checked').value;

    const filteredData = contentData.filter(item => {
        // Search match (title or genres)
        const matchesSearch = item.title.toLowerCase().includes(searchTerm) || 
                              item.genres.some(g => g.toLowerCase().includes(searchTerm));
        
        // Type match
        const matchesType = selectedType === "All" || item.type === selectedType;

        // Genre match (If genres are selected, item must have at least one of them)
        const matchesGenre = checkedGenres.length === 0 || 
                             item.genres.some(g => checkedGenres.includes(g));

        return matchesSearch && matchesType && matchesGenre;
    });

    renderCards(filteredData);
}

// Render Cards to DOM
function renderCards(data) {
    resultsGrid.innerHTML = ''; // Clear previous

    if (data.length === 0) {
        noResults.classList.remove('hidden');
    } else {
        noResults.classList.add('hidden');
        data.forEach(item => {
            const card = document.createElement('div');
            card.classList.add('card');
            card.innerHTML = `
                <img src="${item.image}" alt="${item.title}" class="card-img" loading="lazy">
                <div class="card-content">
                    <h3 class="card-title">${item.title}</h3>
                    <p class="card-desc">${item.description}</p>
                    <div class="card-footer">
                        <span class="type">${item.type}</span>
                        <span class="rating">⭐ ${item.rating}/10</span>
                    </div>
                </div>
            `;
            
            // Add click event to open modal
            card.addEventListener('click', () => openModal(item));
            resultsGrid.appendChild(card);
        });
    }
}

// Modal Logic
function openModal(item) {
    modalTitle.textContent = item.title;
    modalImg.src = item.image;
    modalImg.alt = item.title;
    modalType.textContent = item.type;
    modalRating.textContent = `⭐ ${item.rating}/10`;
    modalGenres.textContent = `Genres: ${item.genres.join(', ')}`;
    modalDesc.textContent = item.description;
    
    modal.showModal();
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

closeModalBtn.addEventListener('click', () => {
    modal.close();
    document.body.style.overflow = 'auto'; // Restore background scrolling
});

// Close modal when clicking outside of the content box
modal.addEventListener('click', (e) => {
    const dialogDimensions = modal.getBoundingClientRect()
    if (
        e.clientX < dialogDimensions.left ||
        e.clientX > dialogDimensions.right ||
        e.clientY < dialogDimensions.top ||
        e.clientY > dialogDimensions.bottom
    ) {
        modal.close();
        document.body.style.overflow = 'auto';
    }
});
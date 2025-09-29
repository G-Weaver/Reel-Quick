let currentPage = 1;
let totalPages = 1;
let isSearchMode = false;
let searchQuery = '';

async function loadNowPlaying(page = 1) {
    document.getElementById('loading').style.display = 'block';
    document.getElementById('error').style.display = 'none';

    try {
        const response = await fetch(`/api/now-playing?page=${page}`);
        const data = await response.json();

        displayMovies(data.results);
        updatePagination(data.page, data.total_pages);
    } catch (error) {
        document.getElementById('error').textContent = 'Failed to load movies';
        document.getElementById('error').style.display = 'block';
    }

    document.getElementById('loading').style.display = 'none';
}

async function searchMovies(query, page = 1) {
    document.getElementById('loading').style.display = 'block';
    document.getElementById('error').style.display = 'none';

    try {
        const response = await fetch(`/api/search?query=${encodeURIComponent(query)}&page=${page}`);
        const data = await response.json();

        displayMovies(data.results);
        updatePagination(data.page, data.total_pages);
    } catch (error) {
        document.getElementById('error').textContent = 'Search failed';
        document.getElementById('error').style.display = 'block';
    }

    document.getElementById('loading').style.display = 'none';
}

function displayMovies(movies) {
    const container = document.getElementById('movies');

    if (!movies?.length) {
        container.innerHTML = '<p>No movies found.</p>';
        return;
    }

    const movieCards = movies.map(movie => {
        const poster = movie.poster_path
            ? `<img src="https://image.tmdb.org/t/p/w300${movie.poster_path}" class="card-img-top" alt="${movie.title}">`
            : '';

        return `
            <div class="col-md-6 col-lg-4 mb-3">
                <div class="card h-100">
                    ${poster}
                    <div class="card-body">
                        <h5 class="card-title">${movie.title}</h5>
                        <p class="card-text">${movie.overview || 'No overview available.'}</p>
                        <p class="card-text">
                            <small class="text-muted">Release: ${movie.formatted_date}</small><br>
                            <small class="text-muted">Rating: ${movie.vote_average || 'N/A'}</small>
                        </p>
                    </div>
                </div>
            </div>
        `;
    }).join('');

    container.innerHTML = movieCards;
}

function updatePagination(page, total) {
    currentPage = page;
    totalPages = total;

    const pagination = document.getElementById('pagination');
    const pageInfo = document.getElementById('page-info');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');

    if (total <= 1) {
        pagination.style.display = 'none';
        return;
    }

    pagination.style.display = 'block';
    pageInfo.textContent = `Page ${page} of ${total}`;
    prevBtn.disabled = page <= 1;
    nextBtn.disabled = page >= total;
}

function showNowPlaying() {
    isSearchMode = false;
    currentPage = 1;
    document.getElementById('search-section').style.display = 'none';
    loadNowPlaying();
}

function showSearch() {
    isSearchMode = true;
    currentPage = 1;
    document.getElementById('search-section').style.display = 'block';
    document.getElementById('movies').innerHTML = '<p>Enter a search term to find movies.</p>';
    document.getElementById('pagination').style.display = 'none';
}

function handleSearch() {
    searchQuery = document.getElementById('search-input').value.trim();
    currentPage = 1;

    if (searchQuery) {
        searchMovies(searchQuery);
    } else {
        document.getElementById('movies').innerHTML = '<p>Enter a search term to find movies.</p>';
        document.getElementById('pagination').style.display = 'none';
    }
}

function previousPage() {
    if (currentPage > 1) {
        currentPage--;
        if (isSearchMode) {
            searchMovies(searchQuery, currentPage);
        } else {
            loadNowPlaying(currentPage);
        }
    }
}

function nextPage() {
    if (currentPage < totalPages) {
        currentPage++;
        if (isSearchMode) {
            searchMovies(searchQuery, currentPage);
        } else {
            loadNowPlaying(currentPage);
        }
    }
}

window.onload = () => showNowPlaying();
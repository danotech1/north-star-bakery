/* =============================================
   North Star Bakery — Favorites Tracker
   Runs on products.html
   ============================================= */

const FAVORITES_KEY = 'northStarFavorites';

/* ---------- Storage helpers ---------- */
function loadFavorites() {
    const stored = localStorage.getItem(FAVORITES_KEY);
    if (!stored) return [];
    try {
        const parsed = JSON.parse(stored);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        console.warn('Could not parse saved favorites:', error);
        return [];
    }
}

function saveFavorites(favorites) {
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favorites));
}

/* ---------- Data helpers ---------- */
function toggleFavorite(productId) {
    const favorites = loadFavorites();
    const index = favorites.indexOf(productId);
    let added;
    if (index > -1) {
        favorites.splice(index, 1);
        added = false;
    } else {
        favorites.push(productId);
        added = true;
    }
    saveFavorites(favorites);
    return { favorites: favorites, added: added };
}

/* ---------- Rendering ---------- */
function renderFavorites(favorites) {
    const list = document.getElementById('favorites-list');
    const emptyMsg = document.getElementById('favorites-empty');
    const summary = document.getElementById('favorites-summary');

    list.innerHTML = '';

    if (favorites.length === 0) {
        emptyMsg.hidden = false;
        summary.textContent = '';
        return;
    }

    emptyMsg.hidden = true;

    let total = 0;
    favorites.forEach(function (id) {
        const product = findProductById(id);
        if (!product) return;
        total += product.price;

        const li = document.createElement('li');
        li.textContent = product.name + ' — $' + product.price.toFixed(2);
        list.appendChild(li);
    });

    summary.textContent = favorites.length + ' item' +
        (favorites.length === 1 ? '' : 's') +
        ' saved (estimated total: $' + total.toFixed(2) + ')';
}

function updateButtonStates(favorites) {
    const buttons = document.querySelectorAll('.fav-btn');
    buttons.forEach(function (button) {
        const id = button.getAttribute('data-product-id');
        const isSaved = favorites.indexOf(id) > -1;
        button.textContent = isSaved ? '★ Saved' : '☆ Save';
        button.classList.toggle('is-favorite', isSaved);
        button.setAttribute('aria-pressed', isSaved ? 'true' : 'false');
    });
}

/* ---------- Event handlers ---------- */
function handleFavoriteClick(event) {
    const button = event.currentTarget;
    const productId = button.getAttribute('data-product-id');
    const result = toggleFavorite(productId);

    renderFavorites(result.favorites);
    updateButtonStates(result.favorites);

    // Announce the change for screen readers
    const panel = document.querySelector('.favorites-panel');
    panel.setAttribute('data-last-action',
        result.added ? 'Added to favorites' : 'Removed from favorites');
}

/* ---------- Initialization ---------- */
function initFavorites() {
    const favorites = loadFavorites();
    renderFavorites(favorites);
    updateButtonStates(favorites);

    const buttons = document.querySelectorAll('.fav-btn');
    buttons.forEach(function (button) {
        button.addEventListener('click', handleFavoriteClick);
    });
}

document.addEventListener('DOMContentLoaded', initFavorites);

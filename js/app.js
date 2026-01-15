/*    CONFIG */
const API_KEY = 'tTjTxJWSS7jeiULg12RjXj2ek1khCTpRX71sWkKF8xfbUc3XrmHgGlSe';
 
const gallery = document.getElementById('gallery');
const loader = document.getElementById('loader');
const categoryButtons = document.querySelectorAll('.categories button');

/* Modal elements */
const modal = document.getElementById('imageModal');
const modalImage = document.getElementById('modalImage');
const modalClose = document.querySelector('.modal-close');
const modalOverlay = document.querySelector('.modal-overlay');

let currentCategory = 'nature';
let page = 1;
let isLoading = false;

/*    FETCH IMAGES */
async function fetchImages(category) {
    if (isLoading) return;
    isLoading = true;
    loader.style.display = 'block';

    try {
        const res = await fetch(
            `https://api.pexels.com/v1/search?query=${category}&per_page20&page=${page}`,
            {
                headers: { Authorization: API_KEY }
            }
        );

        const data = await res.json();
        renderImages(data.photos);
    } catch (err) {
        console.error(err);
    }

    loader.style.display = 'none';
    isLoading = false;
}

/*    RENDER */
function renderImages(images) {
    images.forEach(photo => {
        const card = document.createElement('div');
        card.className = 'card';

        const img = document.createElement('img');
        img.src = photo.src.large;
        img.alt = photo.photographer;

        img.addEventListener('click', () => {
            openModal(photo.src.original);
        });

        card.appendChild(img);
        gallery.appendChild(card);
    });
}

/*    MODAL */
function openModal(src) {
    modalImage.src = src;
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    modal.classList.remove('active');
    modalImage.src = '';
    document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
});

/*    CATEGORY CHANGE */
categoryButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        categoryButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        currentCategory = btn.dataset.category;
        page = 1;
        gallery.innerHTML = '';
        fetchImages(currentCategory);
    });
});

/*    INFINITE SCROLL */
window.addEventListener('scroll', () => {
    if (
        window.innerHeight + window.scrollY >=
        document.body.offsetHeight - 500
    ) {
        page++;
        fetchImages(currentCategory);
    }
});

/*    INIT */
fetchImages(currentCategory);

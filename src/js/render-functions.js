import GLightbox from 'glightbox';
import 'glightbox/dist/css/glightbox.min.css';

const lightbox = new GLightbox({ selector: '.gallery-link', loop: true });

lightbox.on('open', () => {
  document
    .querySelector('.gcontainer')
    .insertAdjacentHTML('afterbegin', `<div class="slide-counter"></div>`);
});

lightbox.on('slide_changed', ({ current }) => {
  const { slideIndex, slideNode } = current;
  document.querySelector('.slide-counter').textContent =
    `${slideIndex + 1}/${document.querySelectorAll('.gallery-link').length}`;
});

const gallery = document.querySelector('.gallery');
const cssLoader = document.querySelector('.css-loader');
const loadMoreBtn = document.querySelector('.load-more-btn');

export function createGallery(images) {
  const galleryItems = images
    .map(
      image => `<li class="gallery-item">
        <a
          class="gallery-link"
          href="${image.largeImageURL}"
          data-description="${image.tags.split(',').slice(0, 3).join(', ')}"
        >
          <img
            src="${image.webformatURL}"
            width=360
            height=200
            alt="${image.tags}"
          />
        </a>
        <div class="gallery-card-content">
          <div class="gallery-card-content-item">
            <span class="gallery-card-content-accent">Likes</span>${image.likes}
          </div>
          <div class="gallery-card-content-item">
            <span class="gallery-card-content-accent">Views</span>${image.views}
          </div>
          <div class="gallery-card-content-item">
            <span class="gallery-card-content-accent">Comments</span>${image.comments}
          </div>
          <div class="gallery-card-content-item">
            <span class="gallery-card-content-accent">Downloads</span>${image.downloads}
          </div>
        </div>
      </li>`
    )
    .join('');

  gallery.insertAdjacentHTML('beforeend', galleryItems);
  gallery.style.marginBottom = '32px';
  lightbox.reload();
}

export function clearGallery() {
  gallery.textContent = '';
  gallery.style.marginBottom = '';
}

export function showLoader() {
  cssLoader.classList.add('loader');
}

export function hideLoader() {
  cssLoader.classList.remove('loader');
}

export function showLoadMoreButton() {
  loadMoreBtn.classList.add('show-btn');
}

export function hideLoadMoreButton() {
  loadMoreBtn.classList.remove('show-btn');
}

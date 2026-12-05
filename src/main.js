import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';
import getImagesByQuery from './js/pixabay-api.js';
import {
  createGallery,
  clearGallery,
  showLoader,
  hideLoader,
  showLoadMoreButton,
  hideLoadMoreButton,
} from './js/render-functions.js';
import errorIconUrl from './img/icon-error.svg';

const form = document.querySelector('.form');
const loadMoreBtn = document.querySelector('.load-more-btn');
let searchText;
let page;
let totalPages;
let previousSearchText;

form.addEventListener('submit', async e => {
  e.preventDefault();

  searchText = new FormData(e.currentTarget).get('search-text').trim();

  if (searchText.length === 0 || searchText === previousSearchText) {
    return;
  }

  page = 1;
  clearGallery();
  hideLoadMoreButton();
  showLoader();

  try {
    const { hits: images, totalHits: totalImages } = await getImagesByQuery(
      searchText,
      page
    );

    previousSearchText = searchText;
    totalPages = Math.ceil(totalImages / 15);

    if (images.length === 0) {
      iziToast.error({
        message:
          'Sorry, there are no images matching your search query. Please try again!',
        backgroundColor: 'rgb(239 64 64)',
        messageColor: 'rgb(250 250 251)',
        messageSize: '16',
        messageLineHeight: '24',
        iconUrl: errorIconUrl,
        maxWidth: 432,
        position: 'topRight',
      });
    } else {
      createGallery(images);
      if (totalPages === 1) {
        iziToast.info({
          message: "We're sorry, but you've reached the end of search results.",
          messageSize: '16',
          messageLineHeight: '24',
          maxWidth: 432,
          position: 'topRight',
        });
      } else {
        showLoadMoreButton();
      }
    }
  } catch (error) {
    previousSearchText = '';
    iziToast.error({
      message: error.message,
      backgroundColor: 'rgb(239 64 64)',
      messageColor: 'rgb(250 250 251)',
      messageSize: '16',
      messageLineHeight: '24',
      iconUrl: errorIconUrl,
      maxWidth: 432,
      position: 'topRight',
    });
  }

  hideLoader();
});

loadMoreBtn.addEventListener('click', async e => {
  hideLoadMoreButton();
  showLoader();
  page++;

  try {
    const { hits: images } = await getImagesByQuery(searchText, page);

    createGallery(images);
  } catch (error) {
    page--;
    iziToast.error({
      message: error.message,
      backgroundColor: 'rgb(239 64 64)',
      messageColor: 'rgb(250 250 251)',
      messageSize: '16',
      messageLineHeight: '24',
      iconUrl: errorIconUrl,
      maxWidth: 432,
      position: 'topRight',
    });
  }

  if (page === totalPages) {
    iziToast.info({
      message: "We're sorry, but you've reached the end of search results.",
      messageSize: '16',
      messageLineHeight: '24',
      maxWidth: 432,
      position: 'topRight',
    });
  } else {
    showLoadMoreButton();
  }

  hideLoader();
  const gallery = document.querySelector('.gallery');

  if (!gallery) {
    return;
  }

  const { height: cardHeight } =
    gallery.firstElementChild.getBoundingClientRect();

  window.scrollBy({ top: cardHeight * 2, behavior: 'smooth' });
});

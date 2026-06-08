import FavoriteRestaurant from '../data/favorite_idb';
import {
  createLikeButtonTemplate,
  createLikedButtonTemplate,
} from '../views/templates/creator';

// Belum rampung

const LikeButtonInitiator = {
  async init({ likeButtonContainer, restaurant }) {
    this._likeButtonContainer = likeButtonContainer;
    this._restaurant = restaurant;

    await this._renderButton();
  },

  async _renderButton() {
    const { id } = this._restaurant;

    if (await this._isRestaurantExist(id)) {
      this._renderLike();
    } else {
      this._renderLiked();
    }
  },

  async _isRestaurantExist(id) {
    const restaurant = await FavoriteRestaurant.getRestaurant(id);

    return !restaurant;
  },

  _renderLike() {
    this._likeButtonContainer.innerHTML = createLikeButtonTemplate();

    console.log('LIke 1');

    const likeButton = document.querySelector('#likeButton');
    likeButton.addEventListener('click', async (event) => {
      event.preventDefault();

      await FavoriteRestaurant.putRestaurant(this._restaurant);
      this._renderButton();
    });
  },

  _renderLiked() {
    this._likeButtonContainer.innerHTML = createLikedButtonTemplate();

    console.log('LIke 2');

    const likeButton = document.querySelector('#likeButton');
    likeButton.addEventListener('click', async (event) => {
      event.preventDefault();

      await FavoriteRestaurant.deleteRestaurant(this._restaurant.id);
      this._renderButton();
    });
  },
};

export default LikeButtonInitiator;

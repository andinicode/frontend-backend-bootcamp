import FavoriteRestaurant from '../../data/favorite_idb';
import { CreateRestaurants } from '../templates/creator';

const Favorite = {
  async render() {
    return `
    <h3>Daftar Restoran</h3>
    <div id=content class="content"></div>
    `;
  },

  async afterRender() {
    const restaurants = await FavoriteRestaurant.getRestaurants();
    const container = document.getElementById('content');
    restaurants.forEach((restaurant) => {
      const content = CreateRestaurants(restaurant);
      container.appendChild(content);
    });
  },
};

export default Favorite;

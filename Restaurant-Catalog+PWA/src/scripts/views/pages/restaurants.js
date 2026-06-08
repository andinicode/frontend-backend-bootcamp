import RestoqiuwResources from '../../data/myresto';
import { CreateRestaurants } from '../templates/creator';
import heroImg from '../../../public/images/heros/hero-image_1.jpg';

const Restaurants = {
  async render() {
    return `
		<div class="hero__container">
			<img src=${heroImg} alt="heroimage" />
			<h3><span style="black: white; text-shadow: 1px 1px 2px rgba(255, 255, 255, 0.8)">Looking for a perfect resto?</span>
        <span style="color: orange;">Let's find it here!</span></h3>
		</div>
    <h3>Daftar Restoran</h3>
    <div id=content class="content"></div>
    `;
  },

  async afterRender() {
    const restaurants = await RestoqiuwResources.restaurants();
    const container = document.getElementById('content');
    restaurants.forEach((restaurant) => {
      const content = CreateRestaurants(restaurant);
      container.appendChild(content);
    });
  },
};

export default Restaurants;

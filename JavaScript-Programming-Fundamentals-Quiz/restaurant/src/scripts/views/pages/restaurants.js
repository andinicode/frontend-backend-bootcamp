import RestoqiuwResources from "../../data/restoqiuw";
import { CreateRestaurants } from "../templates/creator";
import heroImg from "../../../public/images/heros/hero-image_4.jpg";

const Restaurants = {
	async render() {
		return `
		<div class="hero__container">
			<img src=${heroImg} />
			<h3>Cari Restaurant Terbaik Untukmu Disini !!!</h3>
		</div>
    <h3>Daftar Restoran</h3>
    <div id=content class="content"></div>
    `;
	},

	async afterRender() {
		const restaurants = await RestoqiuwResources.restaurants();
		const container = document.getElementById("content");
		restaurants.forEach((restaurant) => {
			const content = CreateRestaurants(restaurant);
			container.appendChild(content);
		});
	},
};

export default Restaurants;

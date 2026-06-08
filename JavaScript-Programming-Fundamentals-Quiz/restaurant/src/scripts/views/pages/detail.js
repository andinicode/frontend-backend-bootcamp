import RestoqiuwResources from "../../data/restoqiuw";
import UrlParser from "../../routes/url-parser";
import { createDetailRestaurant } from "../templates/creator";
import LikeButtonInitiator from "../../utils/like-initiator";

const Detail = {
	async render() {
		return `
    <h3>Restoran</h3>
    <div id=content></div>
		<div id="likeButtonContainer"></div>
    `;
	},

	async afterRender() {
		const { id } = UrlParser.parseActiveUrlWithoutCombiner();
		const restaurant = await RestoqiuwResources.detailRestaurant(id);
		const container = document.getElementById("content");
		container.innerHTML = createDetailRestaurant(restaurant);

		console.log(restaurant);

		LikeButtonInitiator.init({
			likeButtonContainer: document.querySelector("#likeButtonContainer"),
			restaurant,
		});
	},
};

export default Detail;

import map from "../../../public/icon/map.svg";
import star from "../../../public/icon/star.svg";
import API_ENDPOINT from "../../globals/api-endpoint";
import CONFIG from "../../globals/config";

const createDetailRestaurant = (restaurant) => {
	const {
		id,
		name,
		description,
		city,
		address,
		pictureId,
		categories,
		menus,
		rating,
		customerReviews,
	} = restaurant;

	const content = `
			<img src=${API_ENDPOINT.IMAGE.SMALL(pictureId)} />
      <p>${name}</p>
      <p>${description}</p>
      <p>${city}</p>
      <p>${address}</p>
  `;

	return content;
};

const CreateRestaurants = (restaurant) => {
	const { id, name, pictureId, city, rating } = restaurant;

	const content = `
			<div class="restaurant__img">
				<img src=${API_ENDPOINT.IMAGE.SMALL(pictureId)} />
			</div>
			<div class=restaurant__content>
				<h3 class=restaurant__name><a href=#/detail/${id}>${name}</a></h3>
				<div class="restaurant__city">
					${map}
					<p>${city}</p>
				</div>
				<div class="restaurant__rating">
					${star}
					<p>${rating}</p>
				</div>
			</div>
	`;

	const container = document.createElement("div");
	container.setAttribute("id", id);
	container.classList.add("restaurant");
	container.innerHTML = content;

	return container;
};

const createLikeButtonTemplate = () => `
  <button aria-label="like this Restaurant" id="likeButton" class="like">
     <i class="fa fa-heart-o" aria-hidden="true"></i>
  </button>
`;

const createLikedButtonTemplate = () => `
  <button aria-label="unlike this Restaurant" id="likeButton" class="like">
    <i class="fa fa-heart" aria-hidden="true"></i>
  </button>
`;

export {
	createDetailRestaurant,
	CreateRestaurants,
	createLikeButtonTemplate,
	createLikedButtonTemplate,
};

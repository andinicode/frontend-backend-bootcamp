import API_ENDPOINT from '../../globals/api-endpoint';
import CONFIG from '../../globals/config';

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
  console.log('ID:', id);
  console.log('Categories:', categories);
  console.log('Config API URL:', CONFIG.API_URL);
  console.log('rating:', rating);

  const elmCustomerRiview = (reviewItem) => {
    const { name, review, date } = reviewItem;
    return `
		<div>
			<p>name : ${name}</p>
			<p>review : ${review}</p>
			<p>date : ${date}</p>
		</div>
		`;
  };

  const elmMenus = () => {
    const { foods, drinks } = menus;

    const elmFood = foods.map((review) => foodElm(review)).join('');
    const elmdrink = drinks.map((review) => drinkElm(review)).join('');

    return `
			<div>
				<h3>Makanan</h3>
				${elmFood}
			</div>
						<div>
				<h3>Minuman</h3>
				${elmdrink}
			</div>
		`;
  };

  const foodElm = (food) => {
    const { name } = food;
    return `
			<p>name : ${name}</p>
		`;
  };

  const drinkElm = (drink) => {
    const { name } = drink;
    return `
			<p>name : ${name}</p>
		`;
  };

  const containerRiview = () => {
    return `<h3> Customer Review</h3> 
    ${customerReviews.map((review) => elmCustomerRiview(review)).join('')};
 `;
  };

  console.log(containerRiview());

  const content = `
			<img class="detail-image" src=${API_ENDPOINT.IMAGE.SMALL(pictureId)} alt="image of ${name}" />
      <p>${name}</p>
      <p>${description}</p>
      <p>${city}</p>
      <p>${address}</p>
      <div>
      ${containerRiview()}
      ${elmMenus()}
      </div>
  `;
  return content;
};

const CreateRestaurants = (restaurant) => {
  const { id, name, pictureId, city, rating } = restaurant;

  const content = `
			<div class="restaurant__img">
				<img class="lazyload" data-src=${API_ENDPOINT.IMAGE.SMALL(pictureId)} alt="image of ${name}"/>
			</div>
			<div class=restaurant__content>
				<h3 class=restaurant__name><a href=#/detail/${id}>${name}</a></h3>
				<div class="restaurant__city">
					<img src="./icon/map.svg" alt="map icon" />
					<p>${city}</p>
				</div>
				<div class="restaurant__rating">
          <img src="./icon/star.svg" alt="star icon" />
					<p>${rating}</p>
				</div>
			</div>
	`;

  const container = document.createElement('div');
  container.setAttribute('id', id);
  container.classList.add('restaurant');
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

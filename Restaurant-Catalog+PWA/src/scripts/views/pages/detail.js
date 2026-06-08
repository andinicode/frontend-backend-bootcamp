// import RestoqiuwResources from "../../data/myresto";
// import UrlParser from "../../routes/url-parser";
// import { createDetailRestaurant } from "../templates/creator";
// import LikeButtonInitiator from "../../utils/like-initiator";

// const Detail = {
//   async render() {
//     return `
//     <h3>Restoran</h3>
//     <div id=content></div>
// 		<div id="likeButtonContainer"></div>
//     `;
//   },

//   async afterRender() {
//     const { id } = UrlParser.parseActiveUrlWithoutCombiner();
//     const restaurant = await RestoqiuwResources.detailRestaurant(id);
//     const container = document.getElementById("content");
//     container.innerHTML = createDetailRestaurant(restaurant);

//     console.log("inidetail", restaurant);

//     LikeButtonInitiator.init({
//       likeButtonContainer: document.querySelector("#likeButtonContainer"),
//       restaurant,
//     });
//   },
// };

// export default Detail;

import RestoqiuwResources from '../../data/myresto';
import UrlParser from '../../routes/url-parser';
import { createDetailRestaurant } from '../templates/creator';
import LikeButtonInitiator from '../../utils/like-initiator';

const Detail = {
  async render() {
    return `
      <h3>Detail Restoran</h3>
      <div id="content"></div>
      <div id="likeButtonContainer"></div>
    `;
  },

  async afterRender() {
    const { id } = UrlParser.parseActiveUrlWithoutCombiner();
    let restaurant;

    try {
      // Coba ambil data dari API
      restaurant = await RestoqiuwResources.detailRestaurant(id);
    } catch (error) {
      console.error('Gagal mengambil data dari API, mencoba cache...', error);
      // Jika API gagal, coba ambil dari cache
      restaurant = await RestoqiuwResources.getCachedRestaurant(id);
    }

    if (!restaurant || !restaurant.id) {
      // Jika data tidak ditemukan
      document.getElementById('content').innerHTML =
        '<p>Gagal menampilkan data. Silakan coba online kembali.</p>';
      return;
    }

    // Jika data ditemukan
    this.renderContent(restaurant);
  },

  renderContent(restaurant) {
    const container = document.getElementById('content');
    container.innerHTML = createDetailRestaurant(restaurant);

    LikeButtonInitiator.init({
      likeButtonContainer: document.querySelector('#likeButtonContainer'),
      restaurant,
    });
  },
};

export default Detail;

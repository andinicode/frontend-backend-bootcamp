import API_ENDPOINT from '../globals/api-endpoint';

class RestoqiuwResources {
  static async restaurants() {
    try {
      const response = await fetch(API_ENDPOINT.RESTAURANTS);
      const responseJson = await response.json();
      const { restaurants } = await responseJson;

      return restaurants;
    } catch (error) {
      console.log(`Error: ${error.message}`);
      return [];
    }
  }

  static async detailRestaurant(id) {
    try {
      const response = await fetch(API_ENDPOINT.DETAIL(id));
      const responseJson = await response.json();
      const { restaurant } = await responseJson;

      return restaurant;
    } catch (error) {
      console.log(`Error: ${error.message}`);
      return null;
    }
  }
}

export default RestoqiuwResources;

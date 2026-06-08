/* eslint-disable no-prototype-builtins */
import { openDB } from 'idb';
import CONFIG from '../globals/config';

const { IDB_NAME, IDB_VERSION, IDB_OBJECT_FAVORITE } = CONFIG;

const dbPromise = openDB(IDB_NAME, IDB_VERSION, {
  upgrade(database) {
    database.createObjectStore(IDB_OBJECT_FAVORITE, { keyPath: 'id' });
  },
});

const FavoriteRestaurant = {
  async getRestaurant(id) {
    if (!id) {
      return;
    }
    return (await dbPromise).get(IDB_OBJECT_FAVORITE, id);
  },

  async getRestaurants() {
    return (await dbPromise).getAll(IDB_OBJECT_FAVORITE);
  },

  async putRestaurant(restaurant) {
    if (!restaurant.hasOwnProperty('id')) {
      return;
    }
    return (await dbPromise).put(IDB_OBJECT_FAVORITE, restaurant);
  },

  async deleteRestaurant(id) {
    return (await dbPromise).delete(IDB_OBJECT_FAVORITE, id);
  },
};

export default FavoriteRestaurant;

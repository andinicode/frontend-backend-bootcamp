import Restaurants from '../views/pages/restaurants';
import Favorite from '../views/pages/favorite';
import Detail from '../views/pages/detail';

const Routes = {
  '/': Restaurants, // default page
  '/restaurants': Restaurants,
  '/favorite': Favorite,
  '/detail/:id': Detail,
};

export default Routes;

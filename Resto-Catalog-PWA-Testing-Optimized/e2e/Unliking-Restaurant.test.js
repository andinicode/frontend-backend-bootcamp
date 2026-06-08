const assert = require('assert');

Feature('Unliking Restaurant');

Before(({ I }) => {
  I.amOnPage('/#/favorite');
  I.wait(2);
});

Scenario('showing empty liked restaurant', ({ I }) => {
  I.see('', '#content');
});

Scenario('liking one restaurant and unliking restaurant', async ({ I }) => {
  I.see('', '#content');

  I.amOnPage('/');
  I.wait(3);

  I.seeElement('.restaurant');
  const firstRestaurant = locate('.restaurant__content h3 a').first();
  const firstRestaurantTitle = await I.grabTextFrom(firstRestaurant);
  I.click(firstRestaurant);
  I.wait(2);

  I.seeElement('#likeButton');
  I.click('#likeButton');
  I.wait(2);

  I.amOnPage('/#/favorite');
  I.wait(3);
  I.seeElement('.restaurant');

  const firstLikedRestaurant = locate('.restaurant__content h3 a').first();
  const firstLikedRestaurantTitle = await I.grabTextFrom(firstLikedRestaurant);

  assert.strictEqual(firstRestaurantTitle, firstLikedRestaurantTitle);

  I.click(firstLikedRestaurant);

  I.seeElement('#likeButton');
  I.click('#likeButton');
  I.wait(2);

  I.amOnPage('/#/favorite');
  I.wait(2);
  I.see('', '#content');
});
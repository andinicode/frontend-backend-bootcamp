const DrawerInitiator = {
  init({ button, drawer, content, skip }) {
    button.addEventListener('click', (event) => {
      this._toggleDrawer(event, drawer);
    });

    drawer.addEventListener('click', (event) => {
      this._closeDrawer(event, drawer);
    });

    content.addEventListener('click', (event) => {
      this._closeDrawer(event, drawer);
    });

    skip.addEventListener('click', (event) => {
      this._skipContent(event, content);
    });
  },

  _toggleDrawer(event, drawer) {
    event.stopPropagation();
    if (drawer.classList.contains('open')) {
      drawer.classList.remove('open');
    } else {
      drawer.classList.toggle('open');
    }
  },

  _closeDrawer(event, drawer) {
    event.stopPropagation();
    drawer.classList.remove('open');
  },

  _skipContent(event, content) {
    event.preventDefault();
    content.focus();
  },
};

export default DrawerInitiator;

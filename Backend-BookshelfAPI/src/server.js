const Hapi = require('@hapi/hapi');
const paths = require('./paths.js');

const initialize = async () => {
  const server = Hapi.server({
    port: 9000,
    host: process.env.NODE_ENV !== 'production' ? 'localhost' : '0.0.0.0',
    routes: {
      cors: {
        origin: ['*'],
      },
    },
  });

  server.route(paths);

  await server.start();
  console.log(`Server berjalan pada ${server.info.uri}`);
};

initialize();

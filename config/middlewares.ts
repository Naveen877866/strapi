module.exports = [
  'strapi::errors',
  {
    name: 'strapi::cors',
    config: {
      origin: [process.env.FRONTEND_URL, 'http://localhost:3000', "https://cms.mo.vc"],
      methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'],
      headers: '*',
      keepHeaderOnError: true,
    },
  },
  'strapi::security',
  'strapi::poweredBy',
  'strapi::logger',
  'strapi::query',
  'strapi::body',
  'strapi::session',
  'strapi::favicon',
  'strapi::public',
];

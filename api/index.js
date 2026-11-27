const app = require('../src/server');

module.exports = (req, res) => {
  // Vercel passes raw Node.js req/res objects
  // Express can handle them directly
  return app(req, res);
};

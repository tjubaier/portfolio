// Serve the same contact endpoint during Create React App development.
const contact = require('../api/contact');
module.exports = function setupProxy(app) {
  app.all('/api/contact', contact);
};

const { Router } = require('express');
const newRouter = Router(); 
// const { getAuthorById } = require('../controllers/authorController');   




newRouter.get('/', (req, res) => {
  res.render("form");
});
// newRouter.get('/:authorId', getAuthorById);

module.exports = newRouter;     
const Category = require('../models/categoryModel');

module.exports = {
  async index(req, res) {
    const categories = await Category.getAll();
    res.render('category/form', { categories:null });
  },
  async createForm(req, res) {
      const categories = await Category.getAll();
      res.render('category/form', { categories:null});
    },
  async create(req, res) {
    await Category.create(req.body.name);
    res.redirect('/category');
  },
  async editForm(req, res) {
    const category = await Category.getById(req.params.id);
    res.render('category/form', { category });
  },
  async update(req, res) {
    await Category.update(req.params.id, req.body.name);
    res.redirect('/category');
  },
  async delete(req, res) {
    await Category.delete(req.params.id);
    res.redirect('/category');
  }
};

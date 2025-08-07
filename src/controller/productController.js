const Product = require('../models/productModel');
const Category = require('../models/categoryModel');

module.exports = {
  async index(req, res) {
    const page = parseInt(req.query.page) || 1;
    const pageSize = 5;

    const products = await Product.getAllPaginated(page, pageSize);
    const total = await Product.countAll();
    const totalPages = Math.ceil(total / pageSize);

    res.render('product/viewProd', {
      products,
      currentPage: page,
      totalPages
    });
  },
  async createForm(req, res) {
    const categories = await Category.getAll();
    res.render('product/form', { categories, product: null });
  },
  async create(req, res) {
    await Product.create(req.body);
    res.redirect('/product');
  },
  async editForm(req, res) {
    const categories = await Category.getAll();
    const product = await Product.getById(req.params.id);
    res.render('product/form', { product, categories });
  },
  async update(req, res) {
    await Product.update(req.params.id, req.body);
    res.redirect('/product');
  },
  async delete(req, res) {
    await Product.delete(req.params.id);
    res.redirect('/product');
  }
};

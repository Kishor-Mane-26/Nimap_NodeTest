const express = require('express');
const app = express();
const path = require('path');
const bodyParser = require('body-parser');

const categoryRoutes = require('./src/routes/categoryRoutes');
const productRoutes = require('./src/routes/productRoutes');

app.use(express.static(path.join(__dirname, 'public')));
app.use(bodyParser.urlencoded({ extended: false }));
app.set('view engine', 'ejs');

// Routes
app.get('/', (req, res) => {
  res.render('home');
});
app.use('/category', categoryRoutes);
app.use('/product', productRoutes);

app.listen(3000, () => console.log("Server started on port 3000"));

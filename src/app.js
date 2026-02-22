const express = require('express')
const cors = require('cors')
const app = express()
const productRoutes = require("./modules/product/product.routes");

app.use(express.json())
app.use(cors())

app.use("/api/products", productRoutes);

app.get('/', (req, res) => {
    res.send('API Running ...');
})

module.exports = app;
const express = require("express");

const app = express();

app.use(express.json());

const productRoutes = require("./path/products");
const userRoutes = require("./path/users");
const cartRoutes = require("./path/cart");
const orderRoutes = require("./path/orders");

app.use("/products", productRoutes);
app.use("/users", userRoutes);
app.use("/cart", cartRoutes);
app.use("/orders", orderRoutes);

const PORT = 7000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
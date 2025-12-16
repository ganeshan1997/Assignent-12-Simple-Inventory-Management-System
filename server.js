// Import required modules
const express = require("express");
const fs = require("fs");
const path = require("path");

// Initialize express app
const app = express();

// Middleware to parse JSON request body
app.use(express.json());

// File path for products.json
const productsFilePath = path.join(__dirname, "products.json");

// Utility function to read products
const readProducts = () => {
  const data = fs.readFileSync(productsFilePath, "utf-8");
  return JSON.parse(data);
};

// Utility function to write products
const writeProducts = (data) => {
  fs.writeFileSync(productsFilePath, JSON.stringify(data, null, 2));
};



// ======================
// GET METHOD
// ======================
// Endpoint: /getProducts
// Description: Fetch all products
app.get("/getProducts", (req, res) => {
  const products = readProducts();
  res.status(200).json(products);
});



// ======================
// POST METHOD
// ======================
// Endpoint: /addProduct
// Description: Add new product
app.post("/addproduct", (req, res) => {
const { productId, productName, description, Stock } = req.body;

  //  READ products.json correctly
  const products = readProducts();

  const newProduct = {
    productId,
    productName,
    description,
    Stock
  };

  products.push(newProduct);

  //  WRITE back to products.json
  writeProducts(products);

  res.status(201).json({
    message: "Product added successfully",
    product: newProduct
  });
});



// ======================
// DELETE METHOD
// ======================
// Endpoint: /deleteProduct/:id
// Description: Delete product by productId
app.delete("/deleteProduct/:id", (req, res) => {
  const productId = parseInt(req.params.id);

  let products = readProducts();

  products = products.filter(product => product.productId !== productId);

  writeProducts(products);

  res.status(200).json({
    message: `Product with ID ${productId} deleted successfully`
  });
});



// ======================
// UPDATE METHOD
// ======================
// Endpoint: /updateProduct/:id
// Description: Update description of a product
app.put("/updateProduct/:id", (req, res) => {
  const productId = parseInt(req.params.id);
  const { description } = req.body;

  const products = readProducts();

  const product = products.find(p => p.productId === productId);

  if (!product) {
    return res.status(404).json({ message: "Product not found" });
  }

  product.description = description;
  writeProducts(products);

  res.status(200).json({
    message: "Product updated successfully",
    product
  });
});



// Server listening on port 3000
app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});

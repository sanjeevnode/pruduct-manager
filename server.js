import express, { json } from "express";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const app = express();
app.use(json());

// ✅ Create Product
app.post("/products", async (req, res) => {
  try {
    const { name, category, price } = req.body;
    const product = await prisma.product.create({
      data: { name, category, price: parseFloat(price) },
    });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Read All Products
app.get("/products", async (req, res) => {
  const products = await prisma.product.findMany();
  res.json(products);
});

// ✅ Read Single Product
app.get("/products/:id", async (req, res) => {
  const product = await prisma.product.findUnique({
    where: { id: parseInt(req.params.id) },
  });
  product ? res.json(product) : res.status(404).json({ error: "Not found" });
});

// ✅ Update Product
app.put("/products/:id", async (req, res) => {
  try {
    const { name, category, price } = req.body;
    const product = await prisma.product.update({
      where: { id: parseInt(req.params.id) },
      data: { name, category, price: parseFloat(price) },
    });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ Delete Product
app.delete("/products/:id", async (req, res) => {
  try {
    await prisma.product.delete({ where: { id: parseInt(req.params.id) } });
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(3000, () =>
  console.log("🚀 Server running on http://localhost:3000")
);

const { ObjectId } = require("mongodb");
const getCollection = require("../../config/getCollection");


const createProduct = async (payload) => {
  const col = await getCollection("products");

  const product = {
    name: payload.name,
    price: payload.price,
    category: payload.category,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  const result = await col.insertOne(product);
  return { _id: result.insertedId, ...product };
};

const getAllProducts = async () => {
  const col = await getCollection("products");
  const products = await col.find({}).toArray();
  return products;
};

const getSingleProduct = async (id) => {
  const col = await getCollection("products");
  const product = await col.findOne({ _id: new ObjectId(id) });

  if (!product) {
    throw new Error("Product not found");
  }
  return product;
};

const updateProduct = async (id, payload) => {
  const col = await getCollection("products");

  await col.updateOne(
    { _id: new ObjectId(id) },
    { $set: { ...payload, updatedAt: new Date() } }
  );

  const updatedProduct = await col.findOne({ _id: new ObjectId(id) });
  return updatedProduct;
};

const deleteProduct = async (id) => {
  const col = await getCollection("products");

  const product = await col.findOne({ _id: new ObjectId(id) });
  if (!product) {
    throw new Error("Product not found");
  }

  await col.deleteOne({ _id: new ObjectId(id) });
  return product;
};

module.exports = {
  createProduct,
  getAllProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
};
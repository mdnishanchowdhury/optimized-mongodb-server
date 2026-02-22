const service = require("./product.service");


const createProduct = async (req, res) => {
  try {
    const payload = req.body;
    const result = await service.createProduct(payload);

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: result,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to create product",
      error: error.message,
    });
  }
};


const getProducts = async (req, res) => {
  try {
    const products = await service.getAllProducts();
    res.status(200).json({
      success: true,
      message: "Product fetched successfully",
      data: products,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch products",
      error: error.message,
    });

  }
};

const getSingleProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const product = await service.getSingleProduct(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }
    res.status(200).json({
      success: true,
      message: "'Product fetched'",
      data: product
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to fetch product",
      error: error.message,
    });
  }
};

const updateProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const payload = req.body;
    const updated = await service.updateProduct(id, payload);

    if (updated.modifiedCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found or no changes made"
      });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: updated
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to update product",
      error: error.message,
    });
  }
};

const deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const deleted = await service.deleteProduct(id);

    if (deleted.deletedCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Product not found"
      });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      data: deleted
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to delete product",
      error: error.message,
    });
  }
};

module.exports = {
  createProduct,
  getProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct
};

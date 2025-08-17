const mongoose = require('mongoose');
const { Product } = require('../db/models/index'); 
const { logger } = require('../utils/index');

// The ProductService object encapsulates all the business logic for products.
const ProductService = {

  /**
   * Creates a new product in the database.
   * @param {Object} productData - The data for the new product.
   * @returns {Object} The newly created product object.
   */
  async createProduct(productData) {
    try {
      const newProduct = new Product(productData);
      await newProduct.save();

      logger.info(`New product created: ${newProduct.name}`);
      return newProduct;
    } catch (error) {
      logger.error('Error creating product:', error);
      throw new Error("Failed to create product.");
    }
  },

  /**
   * Retrieves all products from the database.
   * @returns {Array} An array of all product objects.
   */
  async getProducts() {
    try {
      const products = await Product.find();
      return products;
    } catch (error) {
      logger.error("Error fetching products:", error);
      throw new Error("Failed to fetch products.");
    }
  }
};

module.exports = ProductService;

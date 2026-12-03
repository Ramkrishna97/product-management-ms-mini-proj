import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/products';

class ProductService {
  // Get all products
  async getProducts() {
    try {
      const response = await axios.get(`${API_BASE_URL}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching products:', error);
      throw error;
    }
  }

  // Create a new product
  async createProduct(productData) {
    try {
      const response = await axios.post(`${API_BASE_URL}`, productData);
      return response.data;
    } catch (error) {
      console.error('Error creating product:', error);
      throw error;
    }
  }

  // Update an existing product
  async updateProduct(productId, productData) {
    try {
      const response = await axios.put(`${API_BASE_URL}/${productId}`, productData);
      return response.data;
    } catch (error) {
      console.error('Error updating product:', error);
      throw error;
    }
  }

  // Delete a product by ID
  async deleteProduct(productId) {
    try {
      const response = await axios.delete(`${API_BASE_URL}/${productId}`);
      return response.data;
    } catch (error) {
      console.error('Error deleting product:', error);
      throw error;
    }
  }

  // Delete all products
  async deleteAllProducts() {
    try {
      const response = await axios.delete(`${API_BASE_URL}/delete-all`);
      return response.data;
    } catch (error) {
      console.error('Error deleting all products:', error);
      throw error;
    }
  }
}

export default ProductService;
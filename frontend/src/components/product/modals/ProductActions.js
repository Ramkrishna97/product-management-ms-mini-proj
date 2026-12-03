'use strict';

import React, { useState } from 'react';
import ProductService from '../../services/ProductService';

const ProductActions = ({ onProductsUpdated }) => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [selectedProductIds, setSelectedProductIds] = useState([]);
  const [deleteAllConfirmed, setDeleteAllConfirmed] = useState(false);
  
  // Handle individual product deletion
  const handleDeleteProduct = async (productId) => {
    if (confirm(`Are you sure you want to delete this product?`)) {
      try {
        const productService = new ProductService();
        await productService.deleteProduct(productId);
        
        // Update the list of products
        onProductsUpdated();
      } catch (error) {
        console.error('Error deleting product:', error);
        alert('Failed to delete product. Please try again.');
      }
    }
  };
  
  // Handle bulk deletion
  const handleDeleteAllProducts = async () => {
    if (!deleteAllConfirmed) {
      setDeleteAllConfirmed(true);
      return;
    }
    
    if (confirm(`Are you sure you want to delete all products? This action cannot be undone.`)) {
      try {
        const productService = new ProductService();
        await productService.deleteAllProducts();
        
        // Update the list of products
        onProductsUpdated();
      } catch (error) {
        console.error('Error deleting all products:', error);
        alert('Failed to delete all products. Please try again.');
      }
    }
  };
  
  return (
    <div className="bg-white shadow rounded p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Product Actions</h2>
      
      <div className="space-y-4">
        {/* Bulk Delete Button */}
        <div>
          <button
            onClick={() => setShowDeleteModal(true)}
            className="px-6 py-2 bg-red-600 text-white font-medium rounded-lg hover:bg-red-700 transition-colors"
          >
            Delete Selected Products
          </button>
        </div>
        
        {/* Delete All Products Button */}
        <div>
          <button
            onClick={handleDeleteAllProducts}
            className={`px-6 py-2 font-medium rounded-lg transition-colors ${
              deleteAllConfirmed ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-gray-300 cursor-not-allowed text-gray-500'
            }`}
          >
            Delete All Products
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductActions;
'use strict';

import React, { useState } from 'react';
import ProductService from '../../services/ProductService';

const CreateProductForm = ({ onProductCreated }) => {
  const [productName, setProductName] = useState('');
  const [productDescription, setProductDescription] = useState('');
  const [productPrice, setProductPrice] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!productName.trim()) {
      newErrors.productName = 'Product name is required';
    }
    
    if (productPrice <= 0) {
      newErrors.productPrice = 'Price must be greater than zero';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setIsSubmitting(true);
    
    try {
      const productService = new ProductService();
      const productData = {
        productName,
        productDescription,
        productPrice: parseFloat(productPrice)
      };
      
      const response = await productService.createProduct(productData);
      
      // Reset form and notify parent
      setProductName('');
      setProductDescription('');
      setProductPrice('');
      
      if (onProductCreated) {
        onProductCreated(response);
      }
    } catch (error) {
      console.error('Error creating product:', error);
      alert('Failed to create product. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white shadow rounded p-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Create New Product</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="productName" className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
          <input
            type="text"
            id="productName"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
              errors.productName ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.productName && <p className="mt-1 text-sm text-red-500">{errors.productName}</p>}
        </div>
        
        <div>
          <label htmlFor="productDescription" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea
            id="productDescription"
            value={productDescription}
            onChange={(e) => setProductDescription(e.target.value)}
            rows={3}
            className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors border-gray-300"
          ></textarea>
        </div>
        
        <div>
          <label htmlFor="productPrice" className="block text-sm font-medium text-gray-700 mb-1">Price</label>
          <input
            type="number"
            id="productPrice"
            step="0.01"
            min="0.01"
            value={productPrice}
            onChange={(e) => setProductPrice(e.target.value)}
            className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
              errors.productPrice ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.productPrice && <p className="mt-1 text-sm text-red-500">{errors.productPrice}</p>}
        </div>
        
        <button
          type="submit"
          disabled={isSubmitting}
          className={`px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors ${
            isSubmitting ? 'opacity-80 cursor-not-allowed' : ''
          }`}
        >
          {isSubmitting ? 'Creating...' : 'Create Product'}
        </button>
      </form>
    </div>
  );
};

export default CreateProductForm;
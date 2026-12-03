'use strict';

import logo from './logo.svg';
import './App.css';
import ProductList from './components/product/tables/ProductList';
import CreateProductForm from './components/product/forms/CreateProductForm';
import ProductActions from './components/product/modals/ProductActions';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-900">Product Management System</h1>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left Column - Product List */}
          <div className="md:col-span-2">
            <ProductList />
          </div>

          {/* Right Column - Create Form and Actions */}
          <div className="space-y-6">
            <CreateProductForm />
            <ProductActions />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
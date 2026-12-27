
import React, { useState, useEffect } from 'react';
import Form from "./components/Form";

const App = () => {

  const [productsData, setProductsData] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [editProduct, setEditProduct] = useState(null);

  useEffect(() => {
    const getProduct = async () => {
      try {

        let savedProducts = localStorage.getItem("products");
        savedProducts = JSON.parse(savedProducts);

        if (Array.isArray(savedProducts) && savedProducts.length > 0) {

          setProductsData(savedProducts);
          setAllProducts(savedProducts);

        } else {

          console.log("API calling started");

          let response = await fetch(
            "https://task-ruddy-eta-87.vercel.app/api/products"
          );

          let result = await response.json();

          console.log("API DATA:", result);

          localStorage.setItem(
            "products",
            JSON.stringify(result.products)
          );

          setProductsData(result.products);
          setAllProducts(result.products);
        }

      } catch (error) {
        console.log("API ERROR:", error);
      }
    };

    getProduct();

  }, []);

 
  const handleReloadAPI = async () => {
    try {
      let response = await fetch(
        "https://task-ruddy-eta-87.vercel.app/api/products"
      );

      let result = await response.json();

      setProductsData(result.products);
      setAllProducts(result.products);

      localStorage.setItem(
        "products",
        JSON.stringify(result.products)
      );

      console.log("API Reloaded Successfully");

    } catch (error) {
      console.log("API ERROR:", error);
    }
  };

  // Add Product
  const handleAddProduct = (newProduct) => {

    const updatedProducts = [...allProducts, newProduct];

    setProductsData(updatedProducts);
    setAllProducts(updatedProducts);

    localStorage.setItem(
      "products",
      JSON.stringify(updatedProducts)
    );

    setShowForm(false);
  };

  // Update Product
  const handleUpdateProduct = (updatedProduct) => {

    const updatedProducts = allProducts.map((val) => {

      if (val.id === updatedProduct.id) {
        return updatedProduct;
      } else {
        return val;
      }

    });

    setProductsData(updatedProducts);
    setAllProducts(updatedProducts);

    localStorage.setItem(
      "products",
      JSON.stringify(updatedProducts)
    );

    setShowForm(false);
  };

  // Delete Product
  const handleDeleteProduct = (id) => {

    const updatedProducts = allProducts.filter((products) => {
      return products.id !== id;
    });

    setProductsData(updatedProducts);
    setAllProducts(updatedProducts);

    localStorage.setItem(
      "products",
      JSON.stringify(updatedProducts)
    );

  };

  
  const categories = [...new Set(
    allProducts.map((product) => product.category)
  )];
 
  const filteredProducts = allProducts.filter((product) => {

    const matchesSearch = product.title
      ?.toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;

  });

  return (

    <div className="min-h-screen bg-slate-50 px-4 py-6 md:px-8 lg:px-12">

      
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Products
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Manage your products in one place
          </p>
        </div>

     
        <div className="flex flex-wrap gap-3">

          <button
            onClick={handleReloadAPI}
            className="rounded-lg bg-slate-700 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-slate-800"
          >
            ↻ Reload API
          </button>

          <button
            onClick={() => {
              setEditProduct(null);
              setShowForm(true);
            }}
            className="rounded-lg bg-red-600 px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-red-700"
          >
            + Add Product
          </button>

        </div>

      </div>

     
      <div className="my-7 flex flex-col gap-3 sm:flex-row">

        <input
          type="text"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-gray-100 sm:flex-1"
        />

        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-black focus:ring-2 focus:ring-gray-100 sm:w-56"
        >

          <option value="">All Categories</option>

          {categories.map((category, index) => (
            <option key={index} value={category}>
              {category}
            </option>
          ))}

        </select>

      </div>

     
      {showForm && (
        <div className="mb-8 rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:p-7">

          <Form
            setShowForm={setShowForm}
            handleAddProduct={handleAddProduct}
            handleUpdateProduct={handleUpdateProduct}
            editProduct={editProduct}
            setEditProduct={setEditProduct}
          />

        </div>
      )}

      
      <div className="mb-5 flex items-center justify-between">

        <h2 className="text-xl font-semibold text-slate-800">
          All Products
        </h2>

        <p className="text-sm text-slate-500">
          {filteredProducts.length} Products
        </p>

      </div>

      
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

        {filteredProducts.map((products) => (

          <div
            key={products.id}
            className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
          >

            
            <div className="flex h-52 items-center justify-center bg-slate-100 p-5">

              <img
                src={products.image}
                alt={products.title}
                className="h-full w-full object-contain"
              />

            </div>

            
            <div className="p-5">

              <p className="mb-2 inline-block rounded-full bg-red-50 px-3 py-1 text-xs font-medium text-red-600">
                {products.category}
              </p>

              <h2 className="mb-2 line-clamp-2 text-lg font-semibold text-slate-800">
                {products.title}
              </h2>

              <p className="mb-4 text-xl font-bold text-slate-900">
                ₹{products.price}
              </p>

              <div className="flex gap-3">

                <button
                  onClick={() => handleDeleteProduct(products.id)}
                  className="flex-1 rounded-lg bg-red-50 px-3 py-2 font-medium text-red-600 transition hover:bg-red-600 hover:text-white"
                >
                  Delete
                </button>

                <button
                  onClick={() => {
                    setEditProduct(products);
                    setShowForm(true);
                  }}
                  className="flex-1 rounded-lg bg-yellow-100 px-3 py-2 font-medium text-yellow-700 transition hover:bg-yellow-400 hover:text-black"
                >
                  Edit
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

      
      {filteredProducts.length === 0 && (
        <div className="mt-12 rounded-xl border border-dashed border-slate-300 bg-white py-12 text-center">

          <h2 className="text-xl font-semibold text-slate-700">
            No Products Found
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Try searching with another name or category.
          </p>

        </div>
      )}

    </div>
  );
};

export default App;

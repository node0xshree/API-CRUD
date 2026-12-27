
import React, { useEffect, useState } from 'react';

const Form = ({
  setShowForm,
  handleAddProduct,
  editProduct,
  handleUpdateProduct,
  setEditProduct
}) => {

  const [formData, setFormData] = useState({

    title: "",
    price: "",
    category: "",
    description: "",
    stock: "",
    rating: "",
    image: ""

  });

  // Fill form when Edit is clicked
  useEffect(() => {

    if (editProduct == null) {
      return;
    } else {
      setFormData(editProduct);
    }

  }, [editProduct]);

  const handleSubmit = (e) => {

    e.preventDefault();

    let productId;

    if (editProduct) {
      productId = editProduct.id;
    } else {
      productId = Date.now();
    }

    const newProduct = {

      id: productId,
      ...formData,
      price: Number(formData.price),
      stock: Number(formData.stock),
      rating: Number(formData.rating)

    };

    if (editProduct) {
      handleUpdateProduct(newProduct);
    } else {
      handleAddProduct(newProduct);
    }

    setFormData({

      title: "",
      price: "",
      category: "",
      description: "",
      stock: "",
      rating: "",
      image: ""

    });

    setEditProduct(null);
    setShowForm(false);

  };

  return (

    <div className="mx-auto max-w-3xl rounded-xl border border-slate-200 bg-white p-5 shadow-sm md:p-8">

      <h2 className="mb-6 text-2xl font-bold text-slate-800">
        Product Form
      </h2>

      <form onSubmit={handleSubmit}>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          <input
            value={formData.title}
            onChange={(e) => {

              setFormData({
                ...formData,
                title: e.target.value
              });

            }}
            placeholder='Enter Product title'
            type='text'
            required
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-gray-100"
          />

          <input
            value={formData.price}
            onChange={(e) => {

              setFormData({
                ...formData,
                price: e.target.value
              });

            }}
            placeholder='Enter Product price'
            type='number'
            required
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-gray-100"
          />

          <input
            value={formData.category}
            onChange={(e) => {

              setFormData({
                ...formData,
                category: e.target.value
              });

            }}
            placeholder='Enter category'
            type='text'
            required
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-gray-100"
          />

          <input
            value={formData.description}
            onChange={(e) => {

              setFormData({
                ...formData,
                description: e.target.value
              });

            }}
            placeholder='Enter description'
            type='text'
            required
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-gray-100"
          />

          <input
            value={formData.stock}
            onChange={(e) => {

              setFormData({
                ...formData,
                stock: e.target.value
              });

            }}
            placeholder='Enter stock'
            type='number'
            required
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-gray-100"
          />

          <input
            value={formData.rating}
            onChange={(e) => {

              setFormData({
                ...formData,
                rating: e.target.value
              });

            }}
            placeholder='Enter rating'
            type='number'
            required
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-gray-100"
          />

          <input
            value={formData.image}
            onChange={(e) => {

              setFormData({
                ...formData,
                image: e.target.value
              });

            }}
            placeholder='Enter image URL'
            type='text'
            required
            className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-black focus:ring-2 focus:ring-gray-100 md:col-span-2"
          />

        </div>

        <div className="mt-7 flex flex-wrap gap-3">

          <button
            type="submit"
            className="rounded-lg bg-blue-600 px-6 py-3 font-medium text-white shadow-sm transition hover:bg-blue-700"
          >
            Submit Product
          </button>

          <button
            type="button"
            onClick={() => {

              setFormData({
                title: "",
                price: "",
                category: "",
                description: "",
                stock: "",
                rating: "",
                image: ""
              });

              setEditProduct(null);
              setShowForm(false);

            }}
            className="rounded-lg border border-slate-300 bg-slate-100 px-6 py-3 font-medium text-slate-700 transition hover:bg-slate-200"
          >
            Cancel
          </button>

        </div>

      </form>

    </div>

  );
};

export default Form;

"use client";

import { useState } from "react";

export default function PlaceOrderForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    product: "",
    quantity: "",
    price: "",
    whatsapp: "",
    address: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center px-4 py-10 relative overflow-hidden"
    >
      {/* MAIN BACKGROUND = GRADIENT */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#040B37] to-[#1C4ED1] z-0" />

      {/* formbg.svg OVER THE GRADIENT */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-70 mix-blend-multiply  z-0"
        style={{ backgroundImage: "url('/formbg.svg')" }}
      />

      {/* CONTENT */}
      <div className="relative z-10 w-full max-w-3xl rounded py-10 px-6 sm:px-10 shadow-xl">
        <h1 className="text-white text-3xl font-semibold text-center mb-2">
          Place Order Form
        </h1>
        <p className="text-gray-200 text-center mb-10 text-sm">
          Fill This Form to Place Order
        </p>

        <form className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              name="firstName"
              placeholder="First name"
              onChange={handleChange}
              className="p-3 rounded w-full outline-none bg-white text-gray-800"
            />
            <input
              type="text"
              name="lastName"
              placeholder="Last name"
              onChange={handleChange}
              className="p-3 rounded w-full outline-none bg-white text-gray-800"
            />
          </div>

          <input
            type="text"
            name="phone"
            placeholder="Phone Number"
            onChange={handleChange}
            className="p-3 rounded w-full outline-none bg-white text-gray-800"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <select
              name="product"
              onChange={handleChange}
              className="p-3 rounded w-full bg-white text-gray-800 outline-none"
            >
              <option value="">Select Product</option>
              <option value="Branded Mug">Mugs</option>
              <option value="Premium Notebook">Diaries</option>
              <option value="Polo Shirt">T-Shirts</option>
              <option value="Umbrella">Calendars</option>
              <option value="Branded Tote Bag">Branded Tote Bag</option>
              <option value="Executive Water Flask">Hampers</option>
            </select>

            <select
              name="quantity"
              onChange={handleChange}
              className="p-3 rounded w-full bg-white text-gray-800 outline-none"
            >
              <option value="">Quantity</option>
              <option value="1 Dozen">1 Dozen</option>
              <option value="2 Dozen">2 Dozen</option>
              <option value="3 Dozen">3 Dozen</option>
            </select>
          </div>

          <input
            type="text"
            name="price"
            placeholder="Price (₦)"
            onChange={handleChange}
            className="p-3 rounded w-full outline-none bg-white text-gray-800"
          />

          <input
            type="text"
            name="whatsapp"
            placeholder="Whatsapp Number"
            onChange={handleChange}
            className="p-3 rounded w-full outline-none bg-white text-gray-800"
          />

          <input
            type="text"
            name="address"
            placeholder="Delivery Address in Details (State and Town)"
            onChange={handleChange}
            className="p-3 rounded w-full outline-none bg-white text-gray-800"
          />

          <button
            type="submit"
            className="block w-full md:w-[40%] mx-auto bg-gradient-to-r from-blue-600 to-blue-400 text-white font-semibold py-3 rounded-full mt-4 hover:opacity-90 transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

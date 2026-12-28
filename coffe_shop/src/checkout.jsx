
import { useState } from "react";

function Checkout({ cart, total, onPlaceOrder }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty!");
      return;
    }

    onPlaceOrder({ name, phone, address });
  };

  return (
    <section className="bg-white dark:bg-[#1C1917] py-20 px-8 md:px-20 transition-colors duration-300">
      <div className="max-w-xl mx-auto">

        <h2 className="text-3xl font-bold text-[#4B2E24] dark:text-[#F8F5F0] text-center mb-8">
          Checkout ☕
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block mb-2 font-semibold text-[#4B2E24] dark:text-gray-200">
              Full Name
            </label>

            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border border-gray-300 dark:border-[#5A4438] bg-white dark:bg-[#29211D] text-gray-900 dark:text-white p-3 rounded-lg outline-none focus:ring-2 focus:ring-[#C58B55] placeholder:text-gray-400 dark:placeholder:text-gray-500"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-[#4B2E24] dark:text-gray-200">
              Phone Number
            </label>

            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="w-full border border-gray-300 dark:border-[#5A4438] bg-white dark:bg-[#29211D] text-gray-900 dark:text-white p-3 rounded-lg outline-none focus:ring-2 focus:ring-[#C58B55] placeholder:text-gray-400 dark:placeholder:text-gray-500"
              placeholder="Enter your phone"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-[#4B2E24] dark:text-gray-200">
              Delivery Address
            </label>

            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              className="w-full border border-gray-300 dark:border-[#5A4438] bg-white dark:bg-[#29211D] text-gray-900 dark:text-white p-3 rounded-lg outline-none focus:ring-2 focus:ring-[#C58B55] placeholder:text-gray-400 dark:placeholder:text-gray-500"
              placeholder="Enter your address"
              rows="3"
            />
          </div>

          <p className="text-xl font-bold text-[#C58B55]">
            Total: ${total}
          </p>

          <button
            type="submit"
            className="w-full bg-[#4B2E24] dark:bg-[#C58B55] text-white py-3 rounded-full hover:bg-[#C58B55] dark:hover:bg-[#A96F3D] transition"
          >
            Place Order
          </button>

        </form>
      </div>
    </section>
  );
}

export default Checkout;

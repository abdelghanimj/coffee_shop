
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
    <section className="bg-white py-20 px-8 md:px-20">
      <div className="max-w-xl mx-auto">

        <h2 className="text-3xl font-bold text-[#4B2E24] text-center mb-8">
          Checkout ☕
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block mb-2 font-semibold">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full border p-3 rounded-lg"
              placeholder="Enter your name"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Phone Number
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="w-full border p-3 rounded-lg"
              placeholder="Enter your phone"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold">
              Delivery Address
            </label>
            <textarea
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              className="w-full border p-3 rounded-lg"
              placeholder="Enter your address"
              rows="3"
            />
          </div>

          <p className="text-xl font-bold text-[#C58B55]">
            Total: ${total}
          </p>

          <button
            type="submit"
            className="w-full bg-[#4B2E24] text-white py-3 rounded-full hover:bg-[#C58B55] transition"
          >
            Place Order
          </button>

        </form>
      </div>
    </section>
  );
}

export default Checkout;

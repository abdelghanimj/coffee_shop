function OrderConfirmation({ order, onBackToMenu }) {
  return (
    <section className="max-w-2xl mx-auto bg-white rounded-2xl shadow-lg p-8 mt-16">
      <div className="text-center">
        <div className="text-6xl mb-4">✅</div>

        <h2 className="text-3xl font-bold text-[#4B2E24]">
          Order Confirmed!
        </h2>

        <p className="text-gray-500 mt-3">
          Thank you for choosing Brew Haven.
        </p>

        <p className="text-[#C58B55] font-bold mt-4">
          Order Number: {order.orderNumber}
        </p>
      </div>

      <div className="border-t border-b border-gray-200 py-6 my-6">
        <h3 className="text-xl font-bold text-[#4B2E24] mb-4">
          Order Summary
        </h3>

        {order.items.map((item) => (
          <div key={item.id} className="flex justify-between mb-3">
            <span className="text-gray-600">
              {item.name} x {item.quantity}
            </span>

            <span className="font-semibold text-[#4B2E24]">
              ${(item.price * item.quantity).toFixed(2)}
            </span>
          </div>
        ))}

        <div className="flex justify-between border-t pt-4 mt-4">
          <span className="font-bold text-lg">Total</span>
          <span className="font-bold text-xl text-[#C58B55]">
            ${order.total}
          </span>
        </div>
      </div>

      <div className="mb-8">
        <h3 className="text-xl font-bold text-[#4B2E24] mb-3">
          Customer Information
        </h3>

        <p className="text-gray-600">Name: {order.customer.name}</p>
        <p className="text-gray-600">Phone: {order.customer.phone}</p>
        <p className="text-gray-600">Address: {order.customer.address}</p>
      </div>

      <button
        onClick={onBackToMenu}
        className="w-full bg-[#4B2E24] text-white py-3 rounded-full hover:bg-[#C58B55] transition font-semibold"
      >
        Back to Menu
      </button>
    </section>
  );
}

export default OrderConfirmation;

import { useState } from "react";
import Checkout from "./Checkout";
import OrderConfirmation from "./OrderConfirmation";

const products = [
  {
    id: 1,
    name: "Espresso",
    description: "Strong and rich coffee flavor.",
    price: 2.5,
    image: "/images/espresso.jfif",
  },
  {
    id: 2,
    name: "Cappuccino",
    description: "Espresso with creamy milk foam.",
    price: 3.5,
    image: "/images/cappuccino.jfif",
  },
  {
    id: 3,
    name: "Latte",
    description: "Smooth coffee with steamed milk.",
    price: 4,
    image: "/images/latte.jfif",
  },
  {
    id: 4,
    name: "Mocha",
    description: "Coffee mixed with rich chocolate.",
    price: 4.5,
    image: "/images/mocha.jfif",
  },
  {
    id: 5,
    name: "Americano",
    description: "Strong black coffee with hot water.",
    price: 3,
    image: "/images/americano.webp",
  },
];

function Menu() {
  const [cart, setCart] = useState([]);
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  // Add product to cart
  const addToCart = (product) => {
    setOrderConfirmation(null);

    setCart((prevCart) => {
      const existingProduct = prevCart.find(
        (item) => item.id === product.id
      );

      if (existingProduct) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prevCart, { ...product, quantity: 1 }];
    });
  };

  // Update product quantity
  const updateQuantity = (productId, amount) => {
    setCart((prevCart) =>
      prevCart
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove product from cart
  const removeFromCart = (productId) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== productId)
    );
  };

  // Calculate total products
  const totalProducts = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // Calculate total price
  const total = cart
    .reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    )
    .toFixed(2);

  // Place order
  const handlePlaceOrder = (customer) => {
    setOrderConfirmation({
      customer,
      items: cart.map((item) => ({ ...item })),
      total,
      orderNumber: `BH-${Date.now().toString().slice(-6)}`,
    });

    setCart([]);
  };

  return (
    <section
      id="menu"
      className="bg-[#F8F5F0] py-24 px-8 md:px-20"
    >
      {/* Order Confirmation */}
      {orderConfirmation && (
        <OrderConfirmation
          order={orderConfirmation}
          onBackToMenu={() => setOrderConfirmation(null)}
        />
      )}

      {/* Shopping Cart */}
      <div className="max-w-2xl mx-auto mb-20">
        <h3 className="text-3xl font-bold text-[#4B2E24] text-center">
          Your Cart 🛒
        </h3>

        <p className="text-gray-600 text-center mt-3">
          Products: {totalProducts}
        </p>

        <p className="text-[#C58B55] font-bold text-center mt-2 text-2xl">
          Total: ${total}
        </p>

        <div className="mt-8">
          {cart.length === 0 ? (
            <p className="text-center text-gray-400">
              Your cart is empty.
            </p>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap justify-between items-center gap-4 bg-white p-5 rounded-xl mb-4 shadow-sm"
              >
                <div>
                  <h4 className="font-bold text-[#4B2E24]">
                    {item.name}
                  </h4>

                  <p className="text-sm text-gray-500">
                    ${item.price.toFixed(2)} each
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-full"
                  >
                    -
                  </button>

                  <span className="font-bold">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-full"
                  >
                    +
                  </button>
                </div>

                <p className="font-bold text-[#C58B55]">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-600 hover:text-red-800 font-semibold"
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Menu Header */}
      <div className="text-center mb-16">
        <p className="text-[#C58B55] uppercase tracking-[4px] mb-4">
          Our Menu
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-[#4B2E24]">
          Discover Our Coffee
        </h2>

        <p className="text-gray-500 mt-4">
          Freshly brewed, perfectly served.
        </p>
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300"
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-56 object-cover"
            />

            <div className="p-6">
              <h3 className="text-xl font-bold text-[#4B2E24]">
                {product.name}
              </h3>

              <p className="text-gray-500 text-sm mt-2">
                {product.description}
              </p>

              <div className="flex items-center justify-between mt-6">
                <span className="text-[#C58B55] font-bold text-xl">
                  ${product.price.toFixed(2)}
                </span>

                <button
                  onClick={() => addToCart(product)}
                  className="bg-[#4B2E24] text-white px-4 py-2 rounded-full hover:bg-[#C58B55] transition"
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Checkout */}
      {cart.length > 0 && (
        <Checkout
          cart={cart}
          total={total}
          onPlaceOrder={handlePlaceOrder}
        />
      )}
    </section>
  );
}

export default Menu;

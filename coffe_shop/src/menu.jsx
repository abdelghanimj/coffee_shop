
import { useState } from "react";
import { useTranslation } from "react-i18next";
import Checkout from "./Checkout";
import OrderConfirmation from "./OrderConfirmation";

const products = [
  {
    id: 1,
    name: "Espresso",
    description: "Strong and rich coffee flavor.",
    price: 2.5,
    image: "/images/espresso.jfif",
    translationKey: "espresso",
    category: "espresso",
  },
  {
    id: 2,
    name: "Cappuccino",
    description: "Espresso with creamy milk foam.",
    price: 3.5,
    image: "/images/cappuccino.jfif",
    translationKey: "cappuccino",
    category: "milk",
  },
  {
    id: 3,
    name: "Latte",
    description: "Smooth coffee with steamed milk.",
    price: 4,
    image: "/images/latte.jfif",
    translationKey: "latte",
    category: "milk",
  },
  {
    id: 4,
    name: "Mocha",
    description: "Coffee mixed with rich chocolate.",
    price: 4.5,
    image: "/images/mocha.jfif",
    translationKey: "mocha",
    category: "chocolate",
  },
  {
    id: 5,
    name: "Americano",
    description: "Strong black coffee with hot water.",
    price: 3,
    image: "/images/americano.webp",
    translationKey: "americano",
    category: "black",
  },
];

function Menu() {
  const { t, i18n } = useTranslation();
  const isArabic = i18n.language.startsWith("ar");

  const [cart, setCart] = useState([]);
  const [orderConfirmation, setOrderConfirmation] = useState(null);

  // Search and Filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortOrder, setSortOrder] = useState("default");

  // Filter and sort products
  const filteredProducts = products
    .filter((product) => {
      const translatedName = t(product.translationKey);
      const translatedDescription = t(
        `${product.translationKey}Description`
      );

      const search = searchTerm.trim().toLowerCase();

      const matchesSearch =
        product.name.toLowerCase().includes(search) ||
        translatedName.toLowerCase().includes(search) ||
        translatedDescription.toLowerCase().includes(search);

      const matchesCategory =
        selectedCategory === "all" ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    })
    .sort((a, b) => {
      if (sortOrder === "low-high") {
        return a.price - b.price;
      }

      if (sortOrder === "high-low") {
        return b.price - a.price;
      }

      return 0;
    });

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

  // Update quantity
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

  // Remove product
  const removeFromCart = (productId) => {
    setCart((prevCart) =>
      prevCart.filter((item) => item.id !== productId)
    );
  };

  // Total products
  const totalProducts = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  // Total price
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
      dir={isArabic ? "rtl" : "ltr"}
      className="bg-[#F8F5F0] dark:bg-[#1C1917] py-24 px-8 md:px-20 transition-colors duration-300"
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
        <h3 className="text-3xl font-bold text-[#4B2E24] dark:text-[#F8F5F0] text-center">
          {t("cart")}
        </h3>

        <p className="text-gray-600 dark:text-gray-300 text-center mt-3">
          {t("products")}: {totalProducts}
        </p>

        <p className="text-[#C58B55] font-bold text-center mt-2 text-2xl">
          {t("total")}: ${total}
        </p>

        <div className="mt-8">
          {cart.length === 0 ? (
            <p className="text-center text-gray-400 dark:text-gray-500">
              {t("emptyCart")}
            </p>
          ) : (
            cart.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap justify-between items-center gap-4 bg-white dark:bg-[#29211D] p-5 rounded-xl mb-4 shadow-sm"
              >
                <div>
                  <h4 className="font-bold text-[#4B2E24] dark:text-[#F8F5F0]">
                    {t(item.translationKey)}
                  </h4>

                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    ${item.price.toFixed(2)} {t("each")}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="bg-gray-200 dark:bg-[#44352D] dark:text-white hover:bg-gray-300 px-3 py-1 rounded-full"
                  >
                    -
                  </button>

                  <span className="font-bold text-[#4B2E24] dark:text-white">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="bg-gray-200 dark:bg-[#44352D] dark:text-white hover:bg-gray-300 px-3 py-1 rounded-full"
                  >
                    +
                  </button>
                </div>

                <p className="font-bold text-[#C58B55]">
                  ${(item.price * item.quantity).toFixed(2)}
                </p>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="text-red-600 dark:text-red-400 font-semibold"
                >
                  {t("remove")}
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Menu Header */}
      <div className="text-center mb-12">
        <p className="text-[#C58B55] uppercase tracking-[4px] mb-4">
          {t("ourMenu")}
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-[#4B2E24] dark:text-[#F8F5F0]">
          {t("discoverCoffee")}
        </h2>

        <p className="text-gray-500 dark:text-gray-400 mt-4">
          {t("freshlyBrewed")}
        </p>
      </div>

      {/* Search and Filter */}
      <div className="max-w-5xl mx-auto mb-12 grid grid-cols-1 md:grid-cols-3 gap-4">

        {/* Search */}
        <input
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder={t("searchPlaceholder", "Search coffee...")}
          className="w-full bg-white dark:bg-[#29211D] text-gray-800 dark:text-white border border-gray-200 dark:border-[#5A4438] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#C58B55]"
        />

        {/* Category Filter */}
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="w-full bg-white dark:bg-[#29211D] text-gray-800 dark:text-white border border-gray-200 dark:border-[#5A4438] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#C58B55]"
        >
          <option value="all">
            {t("filterAll", "All Coffee")}
          </option>
          <option value="espresso">
            {t("filterEspresso", "Espresso")}
          </option>
          <option value="milk">
            {t("filterMilk", "Milk Coffee")}
          </option>
          <option value="chocolate">
            {t("filterChocolate", "Chocolate Coffee")}
          </option>
          <option value="black">
            {t("filterBlack", "Black Coffee")}
          </option>
        </select>

        {/* Sort */}
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="w-full bg-white dark:bg-[#29211D] text-gray-800 dark:text-white border border-gray-200 dark:border-[#5A4438] rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-[#C58B55]"
        >
          <option value="default">
            {t("sortDefault", "Default Order")}
          </option>
          <option value="low-high">
            {t("sortLowHigh", "Price: Low to High")}
          </option>
          <option value="high-low">
            {t("sortHighLow", "Price: High to Low")}
          </option>
        </select>
      </div>

      {/* Products */}
      {filteredProducts.length === 0 ? (
        <p className="text-center text-gray-500 dark:text-gray-400 text-lg py-12">
          {t("noProductsFound", "No coffee found. Try another search.")}
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white dark:bg-[#29211D] rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300"
            >
              <img
                src={product.image}
                alt={t(product.translationKey)}
                className="w-full h-56 object-cover"
              />

              <div className="p-6">
                <h3 className="text-xl font-bold text-[#4B2E24] dark:text-[#F8F5F0]">
                  {t(product.translationKey)}
                </h3>

                <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
                  {t(`${product.translationKey}Description`)}
                </p>

                <div className="flex items-center justify-between mt-6">
                  <span className="text-[#C58B55] font-bold text-xl">
                    ${product.price.toFixed(2)}
                  </span>

                  <button
                    onClick={() => addToCart(product)}
                    className="bg-[#4B2E24] dark:bg-[#C58B55] text-white px-4 py-2 rounded-full hover:bg-[#C58B55] dark:hover:bg-[#A96F3D] transition"
                  >
                    {t("addToCart")}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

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

import { useEffect, useState } from "react";

function Admin({ auth }) {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  console.log("ADMIN PAGE LOADED");
  console.log("AUTH:", auth);

  const getHeaders = () => ({
    "Content-Type": "application/json",
    Authorization: "Basic " + btoa(`${auth.username}:${auth.password}`),
  });

  const fetchOrders = async () => {
    try {
      setError("");

      const response = await fetch(
        "http://localhost:8080/api/orders",
        {
          method: "GET",
          headers: getHeaders(),
        }
      );

      if (response.status === 401 || response.status === 403) {
        throw new Error("Access denied. Check admin login.");
      }

      if (!response.ok) {
        throw new Error("Failed to fetch orders.");
      }

      const data = await response.json();
      console.log("ORDERS:", data);

      setOrders(data);
    } catch (err) {
      console.error("Fetch orders error:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/orders/${id}/status`,
        {
          method: "PUT",
          headers: getHeaders(),
          body: JSON.stringify({ status }),
        }
      );

      if (!response.ok) {
        throw new Error("Could not update order status.");
      }

      // Update the order directly in the UI
      setOrders((previousOrders) =>
        previousOrders.map((order) =>
          order.id === id ? { ...order, status } : order
        )
      );
    } catch (err) {
      console.error("Update status error:", err);
      alert(err.message);
    }
  };

  useEffect(() => {
    if (auth?.username && auth?.password) {
      fetchOrders();
    } else {
      setError("Admin authentication is missing.");
      setLoading(false);
    }
  }, []);

  const formatDate = (date) => {
    if (!date) return "Unknown date";
    return new Date(date).toLocaleString();
  };

  const pendingOrders = orders.filter(
    (order) => order.status === "PENDING"
  ).length;

  const completedOrders = orders.filter(
    (order) => order.status === "COMPLETED"
  ).length;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F5F0] dark:bg-[#1C1917]">
        <p className="text-xl font-semibold text-[#4B2E24] dark:text-white">
          Loading orders...
        </p>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#F8F5F0] dark:bg-[#1C1917] px-4 py-12 sm:px-6">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-[#4B2E24] dark:text-white">
            Admin Dashboard ☕
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            Manage your Brew Haven orders.
          </p>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-lg bg-red-100 p-4 text-red-700">
            {error}
            <button
              onClick={fetchOrders}
              className="ml-4 font-bold underline"
            >
              Try again
            </button>
          </div>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 mb-10">

          <div className="rounded-xl bg-white dark:bg-[#29211D] p-6 shadow">
            <p className="text-gray-500 dark:text-gray-400">
              Total Orders
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#4B2E24] dark:text-white">
              {orders.length}
            </h2>
          </div>

          <div className="rounded-xl bg-white dark:bg-[#29211D] p-6 shadow">
            <p className="text-gray-500 dark:text-gray-400">
              Pending Orders
            </p>
            <h2 className="mt-2 text-3xl font-bold text-orange-500">
              {pendingOrders}
            </h2>
          </div>

          <div className="rounded-xl bg-white dark:bg-[#29211D] p-6 shadow">
            <p className="text-gray-500 dark:text-gray-400">
              Completed Orders
            </p>
            <h2 className="mt-2 text-3xl font-bold text-green-600">
              {completedOrders}
            </h2>
          </div>

        </div>

        {/* Orders */}
        <h2 className="mb-5 text-2xl font-bold text-[#4B2E24] dark:text-white">
          Customer Orders
        </h2>

        {orders.length === 0 && !error ? (
          <div className="rounded-xl bg-white dark:bg-[#29211D] p-8 text-center shadow">
            <p className="text-gray-500 dark:text-gray-400">
              No orders yet.
            </p>
          </div>
        ) : (
          <div className="space-y-5">

            {orders.map((order) => (
              <div
                key={order.id}
                className="rounded-xl bg-white dark:bg-[#29211D] p-6 shadow"
              >

                {/* Order header */}
                <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-[#4B2E24] dark:text-white">
                      Order #{order.id}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {formatDate(order.createdAt)}
                    </p>
                  </div>

                  <span className="text-xl font-bold text-[#C58B55]">
                    ${Number(order.total || 0).toFixed(2)}
                  </span>
                </div>

                {/* Customer information */}
                <div className="mb-5 space-y-2">
                  <p className="text-gray-700 dark:text-gray-300">
                    <strong>Customer:</strong> {order.customerName}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300">
                    <strong>Phone:</strong> {order.phone}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300">
                    <strong>Address:</strong> {order.address}
                  </p>
                </div>

                {/* Products */}
                <div className="mb-5 border-t border-gray-200 pt-4 dark:border-gray-700">
                  <h4 className="mb-3 font-bold text-[#4B2E24] dark:text-white">
                    Products
                  </h4>

                  {order.items?.length > 0 ? (
                    order.items.map((item) => (
                      <div
                        key={item.id}
                        className="mb-2 flex justify-between gap-4 text-gray-600 dark:text-gray-300"
                      >
                        <span>
                          {item.productName} × {item.quantity}
                        </span>
                        <span>
                          ${(Number(item.price) * Number(item.quantity)).toFixed(2)}
                        </span>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500">No products found.</p>
                  )}
                </div>

                {/* Status */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                  <label className="font-semibold text-[#4B2E24] dark:text-white">
                    Order Status:
                  </label>

                  <select
                    value={order.status || "PENDING"}
                    onChange={(e) =>
                      updateStatus(order.id, e.target.value)
                    }
                    className="rounded-lg border border-gray-300 bg-white p-2 text-gray-800 outline-none focus:border-[#C58B55] dark:border-gray-600 dark:bg-[#1C1917] dark:text-white"
                  >
                    <option value="PENDING">Pending</option>
                    <option value="PREPARING">Preparing</option>
                    <option value="COMPLETED">Completed</option>
                    <option value="CANCELLED">Cancelled</option>
                  </select>
                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </section>
  );
}

export default Admin;

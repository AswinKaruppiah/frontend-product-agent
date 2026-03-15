"use client";

import { useState } from "react";

export default function Home() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState(null);

  const sendMessage = async (e) => {
    e.preventDefault();

    setProduct(null);
    setLoading(true);
    try {
      const res = await fetch("http://127.0.0.1:8000/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message }),
      });
      console.log(res);

      const data = await res.json();
      setProduct(data?.response);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
      setMessage("");
    }
  };

  console.log(product);

  return (
    <div className="flex min-h-screen transition-all items-start justify-center bg-zinc-50 p-6 font-sans">
      <main className="w-full max-w-md transition-all rounded-2xl bg-white p-8 shadow-lg">
        <div className="space-y-2">
          <h1 className="text-2xl font-semibold text-zinc-900">
            Product Search
          </h1>
          <p className="text-sm text-zinc-600">Enter the product name below.</p>
        </div>

        <form className="mt-6 space-y-4" onSubmit={sendMessage}>
          <div className="space-y-2">
            <label
              htmlFor="productName"
              className="text-sm font-medium text-zinc-700"
            >
              Product Name
            </label>
            <input
              id="productName"
              name="productName"
              type="text"
              value={message}
              placeholder="e.g. iPhone 15"
              className="w-full rounded-xl border border-zinc-300 px-4 py-3 text-zinc-900 outline-none transition focus:border-zinc-500"
              onChange={(e) => setMessage(e.target.value)}
            />
          </div>

          <button
            type="submit"
            disabled={loading || !message}
            className="w-full rounded-xl bg-zinc-900 px-4 py-3 text-sm font-medium text-white transition hover:bg-zinc-800"
          >
            {loading ? "Loading..." : "Submit"}
          </button>
        </form>
      </main>
      <div
        className={`px-6 transition-all ${product?.product_list?.length ? "w-full" : "w-0"} max-w-3xl`}
      >
        <h1 className="text-2xl font-bold mb-4">{product?.name}</h1>

        {/* Lowest Price */}
        {product && (
          <div className="bg-green-100 p-3 rounded mb-4">
            <div className="flex justify-between">
              <div>
                <h2 className="font-bold">Lowest Price</h2>
                <p>{product?.low_price_of_all?.website}</p>
              </div>
              <a
                href={product?.low_price_of_all?.product_link}
                target="_blank"
                className="text-blue-500 text-sm"
              >
                View
              </a>
            </div>

            <p>
              {product?.low_price_of_all?.currency}{" "}
              {product?.low_price_of_all?.price}
            </p>
          </div>
        )}

        {/* Product List */}
        <div className="space-y-3">
          {product?.product_list?.map((item, i) => (
            <div key={i} className="border p-4 rounded flex justify-between">
              <div>
                <p className="font-semibold">{item?.website}</p>
                <p className="text-sm">{item?.title}</p>
              </div>

              <div className="text-right">
                <p className="font-bold">
                  {item?.currency} {item?.price}
                </p>

                <a
                  href={item?.product_link}
                  target="_blank"
                  className="text-blue-500 text-sm"
                >
                  View
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

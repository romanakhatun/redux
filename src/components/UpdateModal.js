"use client";

import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { updateProduct } from "@/redux/productSlice";

export default function UpdateModal({ show, setShow, data }) {
  const dispatch = useDispatch();
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  useEffect(() => {
    if (data) {
      setName(data.name || "");
      setPrice(data.price || "");
    }
  }, [data]);

  if (!show) return null;

  const handleUpdate = () => {
    dispatch(
      updateProduct({
        id: data.id,
        name,
        price: Number(price),
      }),
    );
    setShow(false);
  };

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-5 rounded w-80">
        <h2 className="text-lg font-bold mb-3">Edit Product</h2>

        <input
          className="border w-full mb-2 p-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="border w-full mb-3 p-2"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <button
          onClick={handleUpdate}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Save
        </button>
      </div>
    </div>
  );
}

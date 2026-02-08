"use client";

import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeProduct, increaseQty, decreaseQty } from "@/redux/productSlice";
import UpdateModal from "@/components/UpdateModal";

export default function ProductApp() {
  const list = useSelector((state) => state.product.list);
  const dispatch = useDispatch();

  const [show, setShow] = useState(false);
  const [editData, setEditData] = useState({});

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-4">
      <div className="bg-white p-6 rounded shadow w-full max-w-lg">
        <h1 className="text-xl font-bold mb-4 text-center">Product List</h1>

        <ul className="space-y-3">
          {list.map((p) => (
            <li
              key={p.id}
              className="border p-3 rounded flex justify-between items-center"
            >
              <div>
                <p className="font-semibold">{p.name}</p>
                <p>${p.price}</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => dispatch(decreaseQty(p.id))}
                  className="px-2 bg-gray-200"
                >
                  -
                </button>

                <span>{p.quantity}</span>

                <button
                  onClick={() => dispatch(increaseQty(p.id))}
                  className="px-2 bg-gray-200"
                >
                  +
                </button>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setShow(true);
                    setEditData(p);
                  }}
                  className="text-blue-500"
                >
                  edit
                </button>

                <button
                  onClick={() => dispatch(removeProduct(p.id))}
                  className="text-red-500"
                >
                  delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <UpdateModal show={show} setShow={setShow} data={editData} />
    </div>
  );
}

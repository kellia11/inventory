import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Products() {

  const navigate = useNavigate();

  const [products, setProducts] = useState([]);
  const [productcode, setCode] = useState("");
  const [productname, setName] = useState("");

  const loadProducts = async () => {
    const res = await axios.get(
      "http://localhost:5000/products"
    );
    setProducts(res.data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const addProduct = async () => {
    await axios.post(
      "http://localhost:5000/products",
      { productcode, productname }
    );

    loadProducts();
  };

  const deleteProduct = async (id) => {
    await axios.delete(
      `http://localhost:5000/products/${id}`
    );

    loadProducts();
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md mb-6">

      <h2 className="text-2xl font-bold mb-4">
        Products
      </h2>

      <div className="flex gap-3 mb-4">

        <input
          placeholder="Product Code"
          className="border p-2 rounded"
          onChange={(e) => setCode(e.target.value)}
        />

        <input
          placeholder="Product Name"
          className="border p-2 rounded"
          onChange={(e) => setName(e.target.value)}
        />

        <button
          onClick={addProduct}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Add Product
        </button>

      </div>

      <table className="w-full border">

        <thead>
          <tr className="bg-gray-200">
            <th className="border p-2">Code</th>
            <th className="border p-2">Name</th>
            <th className="border p-2">Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map((p) => (
            <tr key={p.productcode}>
              <td className="border p-2">
                {p.productcode}
              </td>

              <td className="border p-2">
                {p.productname}
              </td>

              <td className="border p-2">
                <button
                  onClick={() =>
                    deleteProduct(p.productcode)
                  }
                  className="bg-red-600 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>

      </table>

      <div className="mt-4">
        <button
          onClick={() => navigate("/report")}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          View Report
        </button>
      </div>

    </div>
  );
}

export default Products;
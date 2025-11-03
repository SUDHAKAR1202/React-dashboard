import React, { useEffect, useState } from "react";

const Products = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3000/products")
      .then((res) => res.json())
      .then((data) => {
        console.log("Fetched data:", data);
       
        const productArray = Array.isArray(data) ? data : data.products;
        setProducts(productArray || []);
      })
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 text-green-700 text-center">
        Product Transparency Scores
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full border border-gray-300 rounded-lg" border="2px solid black" style={{cellPadding: "20px"}}>
          <thead className="bg-green-600 text-white">
            <tr>
              <th className="p-3 text-center">Product Name</th>
              <th className="p-3 text-center">Score</th>
              <th className="p-3 text-center">Explanation</th>
              <th className="p-3 text-left">Suggestions</th>
              <th className="p-3 text-center">Flags</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((product) => (
                <tr key={product.id} className="border-t hover:bg-gray-50">
                  <td className="p-3 font-semibold">{product.productName}</td>
                  <td className="p-3">{product.score}</td>
                  <td className="p-3">{product.explanation}</td>
                  <td className="p-3">
                    <ul className="list-disc list-inside text-gray-700">
                      {product.suggestions.map((s, i) => (
                        <li key={i}>{s}</li>
                      ))}
                    </ul>
                  </td>
                  <td className="p-3">
                    {product.flags.length > 0 ? (
                      <span className="text-red-600">
                        {product.flags.join(", ")}
                      </span>
                    ) : (
                      <span className="text-green-600">No Flags</span>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="text-center p-4 text-gray-500">
                  Loading or no data available...
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Products;

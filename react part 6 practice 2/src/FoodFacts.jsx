import React, { useState, useEffect } from "react";

function FoodFacts() {
  const [product, setProduct] = useState(null);
  const [productCodes, setProductCodes] = useState([
    "737628064502",
    "3017620429484",
    "0048151623426",
    "0028400047685",
    // Add more product codes as needed
  ]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchAdditionalCodes = async () => {
    setLoading(true);
    const URL = "https://world.openfoodfacts.org/api/v0/search.json?sort_by=unique_scans_n&page_size=10&page=1";
    setError("");
     try {
      const response = await fetch(URL);
      const data = await response.json();
      console.log(data);
      const newProductCodes = data.products.map((product) => product.code);
      setProductCodes((prevCodes) => [...prevCodes, ...newProductCodes]);
    } catch (error) {
      console.error("Error fetching additional codes:", error);
      setError("Failed to fetch additional product codes.");
    }
  };

  const fetchData = async () => {
    setLoading(true);
    setError("");
    try {
      const randomCode = productCodes[Math.floor(Math.random() * productCodes.length)];
      const URL = `https://world.openfoodfacts.org/api/v0/product/${randomCode}.json`;
      const response = await fetch(URL);
      const data = await response.json();
      setProduct(data);
    } catch (error) {
      console.error("Error fetching product data:", error);
      setError("Failed to fetch product data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const fetchCodesAndData = async () => {
      await fetchAdditionalCodes();
      await fetchData();
    };
    fetchCodesAndData();
  }, []); // Empty dependency array ensures this runs once on mount

  return (
    <div>
      <h1>Food Facts</h1>
      <button onClick={fetchData} disabled={loading}>
        {loading ? "Loading..." : "Get Food Fact"}
      </button>
      {error && <p style={{ color: "red" }}>{error}</p>}
      {loading ? (
        <p>Loading...</p>
      ) : product ? (
        <div>
          <h2>{product.product.product_name}</h2>
          <p>{product.product.ingredients_text}</p>
          {/* Render other product details here */}
        </div>
      ) : (
        <p>No product found</p>
      )}
    </div>
  );
}

export default FoodFacts;

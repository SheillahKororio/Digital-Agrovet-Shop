import { useEffect, useState } from "react";
import { fetchJSON } from "../api";
import ProductCard from "../components/ProductCard";
import "./Home.css";

export default function Shop() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [activeCategory, setActiveCategory] = useState("");
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchJSON("/categories/")
      .then(setCategories)
      .catch(() => setError("Could not load categories."));
  }, []);

  useEffect(() => {
    setLoading(true);
    setError("");
    const params = new URLSearchParams();
    if (activeCategory) params.set("category", activeCategory);
    if (search) params.set("search", search);

    fetchJSON(`/products/?${params.toString()}`)
      .then((data) => setProducts(data))
      .catch(() => setError("Could not load products. Please try again."))
      .finally(() => setLoading(false));
  }, [activeCategory, search]);

  return (
    <div>
      <h1 className="page-title">Shop</h1>
      <p className="page-sub">Seeds, fertilizers, feeds, veterinary drugs, tools and more.</p>

      <input
        className="search"
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="chips">
        <button
          className={activeCategory === "" ? "chip active" : "chip"}
          onClick={() => setActiveCategory("")}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            className={activeCategory === c.slug ? "chip active" : "chip"}
            onClick={() => setActiveCategory(c.slug)}
          >
            {c.name}
          </button>
        ))}
      </div>

      {error && <p className="error">{error}</p>}
      {loading && !error && <p>Loading products...</p>}
      {!loading && !error && products.length === 0 && <p>No products found.</p>}

      <div className="grid">
        {products.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  );
}
import { useMemo, useState } from "react";
import useFetch from "../hooks/useFetch";
import ProductCard from "../components/ProductCard";
import { Loader, ErrorMessage } from "../components/Status";
import { API } from "../utils";

export default function Home() {
  const [category, setCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");

  const { data: categories } = useFetch(`${API}/products/categories`);
  const url =
    category === "all"
      ? `${API}/products`
      : `${API}/products/category/${encodeURIComponent(category)}`;
  const { data: products, loading, error } = useFetch(url);

  // Search + sort run on the client for instant results
  const visible = useMemo(() => {
    const term = search.trim().toLowerCase();
    const list = (products || []).filter((p) => p.title.toLowerCase().includes(term));
    if (sort === "low") list.sort((a, b) => a.price - b.price);
    if (sort === "high") list.sort((a, b) => b.price - a.price);
    return list;
  }, [products, search, sort]);

  return (
    <section>
      <h1>All products</h1>

      <div className="controls">
        <div className="control">
          <label htmlFor="search">Search</label>
          <input id="search" type="search" placeholder="Search by title" value={search}
            onChange={(e) => setSearch(e.target.value)} />
        </div>
        <div className="control">
          <label htmlFor="category">Category</label>
          <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="all">All categories</option>
            {(categories || []).map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>
        <div className="control">
          <label htmlFor="sort">Sort by</label>
          <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">Default</option>
            <option value="low">Price: low to high</option>
            <option value="high">Price: high to low</option>
          </select>
        </div>
      </div>

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}
      {!loading && !error && visible.length === 0 && (
        <p className="status">No products match your search.</p>
      )}

      <div className="grid">
        {visible.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
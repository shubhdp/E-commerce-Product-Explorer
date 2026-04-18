import { useEffect, useState } from "react";
import { fetchProducts, fetchCategories } from "../services/api";
import ProductCard from "../components/ProductCard";
import { debounce } from "../utils/debounce";

function Products() {

  const [products,setProducts] = useState([]);
  const [search,setSearch] = useState("");
  const [page,setPage] = useState(0);

  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const itemsPerPage = 8;

  useEffect(()=>{

    const loadData = async () => {

      try {

        setLoading(true);

        const productRes = await fetchProducts();
        const categoryRes = await fetchCategories();

        setProducts(productRes.data);
        setCategories(categoryRes.data);

      } catch (err) {
        console.error(err);
        setError("Failed to load products. Please refresh the page.");

      } finally {
        setLoading(false);

      }

    };

    loadData();

  },[]);

  useEffect(() => {
    setPage(0);
  }, [search, selectedCategory]);

  const handleSearch = debounce((value)=>{
    setSearch(value);
  },300);

  const filtered = products.filter((p) => {

    const matchesSearch =
      p.title.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "" || p.category === selectedCategory;

    return matchesSearch && matchesCategory;

  });

  const start = page * itemsPerPage;
  const current = filtered.slice(start,start+itemsPerPage);

  if (loading) {
    return <p className="p-6">Loading products...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-500">{error}</p>;
  }

  return (

  <div className="p-6">

  <div className="flex gap-4 mb-4 flex-wrap">

  <input
    placeholder="Search products"
    className="border p-2"
    onChange={(e)=>handleSearch(e.target.value)}
  />

  <select
    className="border p-2"
    value={selectedCategory}
    onChange={(e)=>setSelectedCategory(e.target.value)}
  >

  <option value="">All Categories</option>

  {categories.map((cat) => (

  <option key={cat} value={cat}>
    {cat}
  </option>

  ))}

  </select>

  </div>

  <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">

  {current.length === 0 ? (
    <p>No products found.</p>
  ) : (
    current.map(p=>(
      <ProductCard key={p.id} product={p}/>
    ))
  )}

  </div>

  <div className="flex gap-4 mt-6">

  <button
    disabled={page===0}
    onClick={()=>setPage(page-1)}
    className="border px-3 py-1"
  >
  Prev
  </button>

  <button
    disabled={start+itemsPerPage>=filtered.length}
    onClick={()=>setPage(page+1)}
    className="border px-3 py-1"
  >
    Next
  </button>

  </div>

  </div>
);
}

export default Products;
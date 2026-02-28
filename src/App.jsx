import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import "./App.css";

function App(){

  const [products,setProducts]=useState([]);
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  const [search,setSearch]=useState("");

  useEffect(()=>{
    fetch("https://fakestoreapi.com/products")
    .then(res=>{
      if(!res.ok) throw new Error("error");
      return res.json();
    })
    .then(data=>{
      setProducts(data);
      setLoading(false);
    })
    .catch(()=>{
      setError("Failed to fetch products");
      setLoading(false);
    })
  },[]);

  const filtered = products.filter(p =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return(
    <>
    <Navbar/>

    <div className="container">
      <div className="search-box">
  <input 
    className="search"
    placeholder="Search products..."
    onChange={(e)=>setSearch(e.target.value)}
  />
</div>
      
      {loading && <h2 className="center">Loading products...</h2>}
      {error && <h2 className="center error">{error}</h2>}

      <div className="grid">
        {filtered.map(product=>(
          <ProductCard key={product.id} product={product}/>
        ))}
      </div>

    </div>

    <Footer/>
    </>
  )
}

export default App;
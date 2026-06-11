import PropertyDetails from "./pages/PropertyDetails";
import { Routes, Route } from "react-router-dom";
import { useState } from "react";
import PropertyCard from "./components/PropertyCard";
import properties from "./data/properties";
function App() {
  const [search, setSearch] = useState("");
  const [wishlist, setWishlist] = useState([]);
  const [priceFilter, setPriceFilter] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const addToWishlist = (property) => {
  setWishlist([...wishlist, property]);
};

const featuredCount = properties.filter(
  (property) => property.featured
).length;


 const filteredProperties = properties.filter((property) => {
  const matchesSearch = property.location
    .toLowerCase()
    .includes(search.toLowerCase())
    const matchesType =
  typeFilter === "all" ||
  property.type === typeFilter;;


  if (priceFilter === "all")
  return matchesSearch && matchesType;

  if (priceFilter === "under1cr")
    return matchesSearch && matchesType && property.priceValue < 10000000;

  if (priceFilter === "1to2cr")
    return (
      matchesSearch &&
      property.priceValue >= 10000000 &&
      property.priceValue <= 20000000
    );

  if (priceFilter === "above2cr")
    return matchesSearch && matchesType && property.priceValue > 20000000;

  return matchesSearch;
}); 
return (
  <Routes>
    <Route
      path="/"
      element={
        <div>
      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: "20px 50px",
          background: "#1e293b",
          color: "white",
        }}
      >
        <div>
  <h2>EstateHub</h2>
  <p>❤️ Wishlist: {wishlist.length}</p>
</div>

        <div>
          <a href="#" style={{ color: "white", marginRight: "20px" }}>
            Home
          </a>
          <a href="#" style={{ color: "white", marginRight: "20px" }}>
            Properties
          </a>
          <a href="#" style={{ color: "white" }}>
            Contact
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        style={{
          height: "90vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background:
            "linear-gradient(rgba(0,0,0,.5), rgba(0,0,0,.5)), url('https://images.unsplash.com/photo-1560518883-ce09059eeffa')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          color: "white",
          textAlign: "center",
        }}
      >
        <h1 style={{ fontSize: "60px" }}>
          Find Your Dream Home
        </h1>

        <p style={{ fontSize: "20px" }}>
          Discover luxury apartments, villas, and homes.
        </p>

        <button
          style={{
            marginTop: "20px",
            padding: "12px 30px",
            border: "none",
            borderRadius: "8px",
            background: "#f59e0b",
            color: "white",
            cursor: "pointer",
          }}
        >
          Explore Properties
        </button>
      </section>
      <section
  style={{
    display: "flex",
    justifyContent: "center",
    gap: "50px",
    padding: "30px",
    background: "#f1f5f9",
  }}
>
  <div>
    <h2>{properties.length}</h2>
    <p>Total Properties</p>
  </div>

  <div>
    <h2>{featuredCount}</h2>
    <p>Featured Properties</p>
  </div>

  <div>
    <h2>{wishlist.length}</h2>
    <p>Wishlist Items</p>
  </div>
</section>
      <section
  style={{
    padding: "30px",
    textAlign: "center",
    backgroundColor: "#f8fafc",
  }}
>
  <input
    type="text"
    placeholder="Search by city..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
    style={{
      width: "300px",
      padding: "12px",
      border: "1px solid #ccc",
      borderRadius: "8px",
      fontSize: "16px",
    }}
  />
  <select
  value={typeFilter}
  onChange={(e) => setTypeFilter(e.target.value)}
  style={{
    marginLeft: "10px",
    padding: "12px",
    borderRadius: "8px",
  }}
>
  <option value="all">All Types</option>
  <option value="Villa">Villa</option>
  <option value="Apartment">Apartment</option>
  <option value="Penthouse">Penthouse</option>
</select>
</section>
      <section
  style={{
    padding: "60px 40px",
    background: "#f8fafc",
  }}
>
  <h2
    style={{
      textAlign: "center",
      marginBottom: "40px",
      fontSize: "36px",
    }}
  >
    Featured Properties
  </h2>

  <div
    style={{
      display: "flex",
      gap: "20px",
      justifyContent: "center",
      flexWrap: "wrap",
    }}
  >
   {filteredProperties.map((property) => (
  <PropertyCard
  key={property.id}
  property={property}
  addToWishlist={addToWishlist}
/>
))}
  </div>
</section>
            </div>
      }
    />

    <Route
      path="/property/:id"
      element={<PropertyDetails />}
    />
  </Routes>
);
}


export default App;
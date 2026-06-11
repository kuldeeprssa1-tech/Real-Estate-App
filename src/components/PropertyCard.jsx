import { useState } from "react";
import { Link } from "react-router-dom";
function PropertyCard({ property, addToWishlist })  {
  const [isHovered, setIsHovered] = useState(false);
  return (
 <div
  style={{
    border: "1px solid #ddd",
    borderRadius: "10px",
    overflow: "hidden",
    width: "300px",
    transition: "all 0.3s ease",
    cursor: "pointer",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",

  }}
  onMouseEnter={(e) => {
    e.currentTarget.style.transform = "translateY(-10px)";
  }}
  onMouseLeave={(e) => {
    e.currentTarget.style.transform = "translateY(0)";
  }}
>
  
        {
  property.featured && (
    <div
      style={{
        background: "gold",
        padding: "5px",
        textAlign: "center"
      }}
    >
      ⭐ Featured
    </div>
  )
}
     <img
  src={property.image}
  alt={property.title}
  style={{
    width: "100%",
    height: "200px",
    objectFit: "cover",
    transition: "0.5s",
  }}
  onMouseOver={(e) => {
    e.target.style.transform = "scale(1.1)";
  }}
  onMouseOut={(e) => {
    e.target.style.transform = "scale(1)";
  }}
/>

      <div style={{ padding: "15px" }}>
        <h3>{property.title}</h3>
        <p>{property.location}</p>
        <p>🏠 Type: {property.type}</p>
        <h4>{property.price}</h4>
        <p>⭐ Rating: {property.rating}/5</p>
        <p>🛏️ Bedrooms: {property.bedrooms}</p>
<p>🚿  Bathrooms: {property.bathrooms}</p>
<p>📐  Area: {property.area}</p>
       <p>{property.description}</p>

        <Link to={`/property/${property.id}`}>
  <button>View Details</button>
</Link>

<button
  onClick={() => addToWishlist(property)}
  style={{
    marginTop: "10px",
    background: "red",
    color: "white",
    border: "none",
    padding: "10px",
    borderRadius: "5px",
    cursor: "pointer",
  }}
>
  ❤️ Add to Wishlist
</button>
      </div>
    </div>
  );
}

export default PropertyCard;
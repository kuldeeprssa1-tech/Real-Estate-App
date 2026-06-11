import { useState } from "react";
import { useParams } from "react-router-dom";
import properties from "../data/properties";

function PropertyDetails() {
  const { id } = useParams();
  const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [message, setMessage] = useState("");

  const property = properties.find(
    (item) => item.id === Number(id)
  );
  const similarProperties = properties.filter(
  (item) =>
    item.type === property.type &&
    item.id !== property.id
);

  if (!property) {
    return <h2>Property Not Found</h2>;
  }

  return (
    <div
      style={{
        padding: "30px",
        maxWidth: "900px",
        margin: "auto",
      }}
    >
      <img
        src={property.image}
        alt={property.title}
        style={{
          width: "100%",
          height: "450px",
          objectFit: "cover",
          borderRadius: "10px",
        }}
      />

      <h1>{property.title}</h1>

      <h2 style={{ color: "green" }}>
        {property.price}
      </h2>
      <p>
  ⭐ <strong>Rating:</strong> {property.rating}/5
</p>

      <p>
        <strong>📍 Location:</strong> {property.location}
      </p>

      <p>
        <strong>🏠 Type:</strong> {property.type}
      </p>

      <p>
        <strong>🛏️ Bedrooms:</strong> {property.bedrooms}
      </p>

      <p>
        <strong>🚿 Bathrooms:</strong> {property.bathrooms}
      </p>

      <p>
        <strong>📐 Area:</strong> {property.area}
      </p>

      <h3>Description</h3>

      <p>{property.description}</p>

      <h3>Amenities</h3>

      <ul>
        <li>🏊 Swimming Pool</li>
        <li>🚗 Parking</li>
        <li>🌳 Garden</li>
        <li>📶 High Speed WiFi</li>
      </ul>

      <h3>Contact Agent</h3>

<input
  type="text"
  placeholder="Your Name"
  value={name}
  onChange={(e) => setName(e.target.value)}
  style={{
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
  }}
/>

<input
  type="email"
  placeholder="Your Email"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
  style={{
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
  }}
/>

<textarea
  placeholder="Your Message"
  value={message}
  onChange={(e) => setMessage(e.target.value)}
  style={{
    width: "100%",
    padding: "10px",
    height: "100px",
    marginBottom: "10px",
  }}
/>

<button
  onClick={() =>
    alert("Inquiry Sent Successfully!")
  }
  style={{
    padding: "12px 25px",
    background: "#f59e0b",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
  }}
>
  Send Inquiry
</button>
<h2 style={{ marginTop: "40px" }}>
  Similar Properties
</h2>

<div
  style={{
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
  }}
>
  {similarProperties.map((item) => (
    <div
      key={item.id}
      style={{
        border: "1px solid #ddd",
        padding: "10px",
        width: "250px",
        borderRadius: "10px",
      }}
    >
      <img
        src={item.image}
        alt={item.title}
        style={{
          width: "100%",
          height: "150px",
          objectFit: "cover",
        }}
      />

      <h3>{item.title}</h3>

      <p>{item.price}</p>

      <p>{item.location}</p>
    </div>
  ))}
</div>

    </div>
    
  );
}

export default PropertyDetails;
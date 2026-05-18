import { useState } from "react";
import Sofa from "../assets/Sofa.png";
const furnitureList = [
  {
    id: 1,
    name: "Sofa",
    image: Sofa,
  },
  {
    id: 2,
    name: "Chair",
    image: chair,
  },
  {
    id: 3,
    name: "Table",
    image: table,
  },
  {
    id: 4,
    name: "Bed",
    image: bed,
  }
];

const FurnitureCatalog = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Select Furniture</h1>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(2, 1fr)",
        gap: "20px"
      }}>
        {furnitureList.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ddd",
              padding: "15px",
              borderRadius: "10px",
              textAlign: "center"
            }}
          >
            <img
              src={item.image}
              alt={item.name}
              style={{ width: "100%" }}
            />
            <h3>{item.name}</h3>
            <button>
              Place in Room
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FurnitureCatalog;
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [items, setItems] = useState([]);
  const [selected, setSelected] = useState(null); 

  const navigate = useNavigate();

  const furnitureList = [
    { name: "Chair", icon: "🪑" },
    { name: "Table", icon: "🛋️" },
    { name: "Sofa", icon: "🛏️" },
  ];

  const handleDrop = (item) => {
    setItems([...items, item]);
  };

  return (
    <div style={styles.container}>
      
      {/* 🔝 NAVBAR */}
      <div style={styles.navbar}>
        <h2>AR Interior Dashboard 🏠</h2>

        <div>
          <button onClick={() => navigate("/scan")} style={styles.btn}>
            📸 Scan Room
          </button>

          <button onClick={() => navigate("/profile")} style={styles.btn}>
            👤 Profile
          </button>
        </div>
      </div>

      {/* 🔽 MAIN */}
      <div style={styles.main}>
        
        {/* 🪑 SIDEBAR */}
        <div style={styles.sidebar}>
          <h3>Furniture</h3>

          {furnitureList.map((item, index) => (
            <div
              key={index}
              style={styles.item}
              draggable
              onClick={() => setSelected(item)}
              onDragStart={(e) => {
                e.dataTransfer.setData("text/plain", JSON.stringify(item));
              }}
            >
              {item.icon} {item.name}
            </div>
          ))}
        </div>

        {/* 🏠 ROOM AREA */}
        <div
          style={styles.room}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            const item = JSON.parse(e.dataTransfer.getData("text"));
            handleDrop(item);
          }}
        >
          <h3>Room Area</h3>

          {items.length === 0 && <p>Drag furniture here 👇</p>}

          {items.map((item, index) => (
            <div key={index} style={styles.placed}>
              {item.icon} {item.name}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

const styles = {
  container: { height: "100vh", background: "#0f172a" },

  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px",
    background: "#1e293b",
    color: "white",
  },

  btn: {
    marginLeft: "10px",
    padding: "8px 12px",
    cursor: "pointer",
  },

  main: {
    display: "flex",
    height: "90vh",
  },

  sidebar: {
    width: "25%",
    padding: "10px",
    background: "#e2e8f0",
  },

  item: {
    padding: "10px",
    margin: "5px",
    background: "white",
    cursor: "grab",
    borderRadius: "5px",
  },

  room: {
    width: "75%",
    border: "2px dashed white",
    padding: "10px",
    color: "white",
  },

  placed: {
    margin: "5px",
    padding: "8px",
    background: "#22c55e",
    color: "white",
  },
};
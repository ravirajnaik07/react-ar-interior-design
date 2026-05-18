const FurnitureSidebar = ({ furniture }) => {

  const handleDragStart = (item) => {
    localStorage.setItem(
      "dragItem",
      JSON.stringify(item)
    );
  };

  return (
    <div
      style={{
        width: "250px",
        background: "#f5f5f5",
        padding: "20px",
        overflowY: "auto",
      }}
    >
      <h2>Furniture</h2>

      {furniture.map((item) => (
        <div
          key={item.id}
          style={{
            marginBottom: "20px",
            textAlign: "center",
          }}
        >
          <img
            src={item.image}
            alt={item.name}
            draggable
            onDragStart={() =>
              handleDragStart(item)
            }
            style={{
              width: "100px",
              height: "100px",
              objectFit: "contain",
              cursor: "grab",
            }}
          />

          <p>{item.name}</p>
        </div>
      ))}
    </div>
  );
};

export default FurnitureSidebar;
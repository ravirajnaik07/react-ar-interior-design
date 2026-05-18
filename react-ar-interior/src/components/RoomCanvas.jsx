const RoomCanvas = ({
  roomItems,
  setRoomItems,
}) => {

  const allowDrop = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();

    const item = JSON.parse(
      localStorage.getItem("dragItem")
    );

    const roomRect =
      e.currentTarget.getBoundingClientRect();

    const x =
      e.clientX - roomRect.left;

    const y =
      e.clientY - roomRect.top;

    setRoomItems((prev) => [
      ...prev,
      {
        ...item,
        x,
        y,
      },
    ]);
  };

  return (
    <div
      onDragOver={allowDrop}
      onDrop={handleDrop}
      style={{
        flex: 1,
        position: "relative",
        background: "#ddd",
      }}
    >
      <h2
        style={{
          textAlign: "center",
        }}
      >
        Room Canvas
      </h2>

      {roomItems.map((item, index) => (
        <img
          key={index}
          src={item.image}
          style={{
            width: "120px",
            position: "absolute",
            left: item.x,
            top: item.y,
          }}
        />
      ))}
    </div>
  );
};

export default RoomCanvas;
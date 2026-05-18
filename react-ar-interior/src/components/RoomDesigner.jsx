import { useState } from "react";

import sofa from "../assets/Sofa.png";
import chair from "../assets/chair.png";
import FurnitureSidebar from "./FurnitureSidebar";
import RoomCanvas from "./RoomCanvas";

const furnitureData = [
  {
    id: 1,
    name: "Sofa",
    image:
      "https://cdn-icons-png.flaticon.com/512/3082/3082037.png",
  },

  {
    id: 2,
    name: "Chair",
    image:
      "https://cdn-icons-png.flaticon.com/512/2976/2976215.png",
  },

  {
    id: 3,
    name: "Table",
    image:
      "https://cdn-icons-png.flaticon.com/512/1998/1998614.png",
  },
];

const RoomDesigner = () => {
  const [roomItems, setRoomItems] = useState([]);

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
      }}
    >
      <FurnitureSidebar furniture={furnitureData} />

      <RoomCanvas
        roomItems={roomItems}
        setRoomItems={setRoomItems}
      />
    </div>
  );
};

export default RoomDesigner;
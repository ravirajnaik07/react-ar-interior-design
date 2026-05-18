import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

const ScanRoom = () => {
  const videoRef = useRef(null);

  useEffect(() => {
    startCamera();
  }, []);

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
      });

      videoRef.current.srcObject = stream;
    } catch (error) {
      alert("Camera access denied ❌");
    }
  };

  return (
    <div style={{ textAlign: "center" }}>
      <h2>📸 Scan Your Room</h2>

      <video
        ref={videoRef}
        autoPlay
        style={{ width: "100%" }}
      />

      <p>Move camera around your room 🏠</p>
    </div>

    
  );
};

export default ScanRoom;
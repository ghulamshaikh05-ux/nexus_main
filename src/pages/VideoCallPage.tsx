import React, { useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";

const VideoCallPage: React.FC = () => {
  const { roomId } = useParams<{ roomId: string }>();
  const navigate = useNavigate();

  // State for mock toggles
  const [isCameraOn, setIsCameraOn] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);

  // Refs for video streams (mock)
  const localVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  const toggleCamera = () => setIsCameraOn(!isCameraOn);
  const toggleMic = () => setIsMicOn(!isMicOn);

  return (
    <div className="h-screen flex flex-col items-center justify-start bg-gray-900 text-white p-6">
      <h1 className="text-3xl font-bold mb-2">Video Call Room</h1>
      <p className="text-gray-300 mb-6">Room ID: {roomId}</p>

      {/* Video Mock Section */}
      <div className="flex gap-4 w-full justify-center mb-6">
        <div className="w-96 h-64 bg-black rounded-lg flex items-center justify-center">
          <video
            ref={localVideoRef}
            className={`w-full h-full rounded-lg ${!isCameraOn ? "hidden" : ""}`}
            autoPlay
            muted
          />
          {!isCameraOn && <span className="text-gray-400">Camera Off</span>}
        </div>

        <div className="w-96 h-64 bg-black rounded-lg flex items-center justify-center">
          <video
            ref={remoteVideoRef}
            className="w-full h-full rounded-lg"
            autoPlay
          />
          <span className="absolute top-2 right-2 text-gray-400">Remote</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex gap-4">
        <button
          onClick={toggleCamera}
          className={`px-5 py-2 rounded ${
            isCameraOn ? "bg-green-600" : "bg-gray-600"
          } hover:opacity-80`}
        >
          {isCameraOn ? "Turn Camera Off" : "Turn Camera On"}
        </button>

        <button
          onClick={toggleMic}
          className={`px-5 py-2 rounded ${
            isMicOn ? "bg-yellow-500" : "bg-gray-600"
          } hover:opacity-80`}
        >
          {isMicOn ? "Mute" : "Unmute"}
        </button>

        <button
          onClick={() => navigate(-1)}
          className="px-5 py-2 rounded bg-red-600 hover:opacity-80"
        >
          End Call
        </button>
      </div>

      {/* Optional: placeholder message */}
      <p className="mt-6 text-gray-400 text-sm">
        Note: This is a frontend mock. No real WebRTC connection is active.
      </p>
    </div>
  );
};

export default VideoCallPage;

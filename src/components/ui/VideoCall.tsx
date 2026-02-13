import React, { useState, useRef, useEffect } from 'react';
import Peer from 'simple-peer';
import { Card, CardBody, CardHeader } from '../ui/Card';
import { Button } from '../ui/Button';
import { Mic, MicOff, Video, VideoOff, PhoneOff } from 'lucide-react';

interface VideoCallProps {
  roomId: string;
  userId: string;
  onEndCall: () => void;
}

export const VideoCall: React.FC<VideoCallProps> = ({ roomId, userId, onEndCall }) => {
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [peer, setPeer] = useState<Peer.Instance | null>(null);
  const [isAudioEnabled, setIsAudioEnabled] = useState(true);
  const [isVideoEnabled, setIsVideoEnabled] = useState(true);
  const [isConnected, setIsConnected] = useState(false);

  const myVideoRef = useRef<HTMLVideoElement>(null);
  const remoteVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Get local media
    navigator.mediaDevices.getUserMedia({ video: true, audio: true })
      .then((currentStream) => {
        setStream(currentStream);
        if (myVideoRef.current) myVideoRef.current.srcObject = currentStream;

        // Initialize Peer
        const newPeer = new Peer({
          initiator: true,
          trickle: false,
          stream: currentStream,
        });

        newPeer.on('signal', (data) => {
          // In real app, send to server here
          console.log('Signal data:', data);
        });

        newPeer.on('stream', (remoteStream: MediaStream) => {
          if (remoteVideoRef.current) remoteVideoRef.current.srcObject = remoteStream;
          setIsConnected(true);
        });

        newPeer.on('close', () => {
          setIsConnected(false);
          onEndCall();
        });

        setPeer(newPeer);
      })
      .catch((err) => console.error('Media access error:', err));

    return () => {
      if (stream) stream.getTracks().forEach(track => track.stop());
      if (peer) peer.destroy();
    };
  }, [roomId, userId, onEndCall, peer, stream]);

  const toggleAudio = () => {
    if (!stream) return;
    const audioTrack = stream.getAudioTracks()[0];
    if (audioTrack) {
      audioTrack.enabled = !audioTrack.enabled;
      setIsAudioEnabled(audioTrack.enabled);
    }
  };

  const toggleVideo = () => {
    if (!stream) return;
    const videoTrack = stream.getVideoTracks()[0];
    if (videoTrack) {
      videoTrack.enabled = !videoTrack.enabled;
      setIsVideoEnabled(videoTrack.enabled);
    }
  };

  const endCall = () => {
    if (stream) stream.getTracks().forEach(track => track.stop());
    if (peer) peer.destroy();
    onEndCall();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-4xl">
        <CardHeader className="flex justify-between items-center">
          <h2 className="text-lg font-bold">Video Call</h2>
          <div className="flex items-center gap-2">
            <div className={`w-3 h-3 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></div>
            <span className="text-sm text-gray-600">
              {isConnected ? 'Connected' : 'Connecting...'}
            </span>
          </div>
        </CardHeader>

        <CardBody>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <div className="relative">
              <video ref={myVideoRef} autoPlay muted className="w-full h-64 bg-gray-900 rounded-lg object-cover" />
              <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm">You</div>
            </div>

            <div className="relative">
              <video ref={remoteVideoRef} autoPlay className="w-full h-64 bg-gray-900 rounded-lg object-cover" />
              <div className="absolute bottom-2 left-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-sm">Remote</div>
            </div>
          </div>

          <div className="flex justify-center gap-4">
            <Button variant={isAudioEnabled ? "outline" : "error"} onClick={toggleAudio}><>{isAudioEnabled ? <Mic size={24} /> : <MicOff size={24} />}</></Button>
            <Button variant={isVideoEnabled ? "outline" : "error"} onClick={toggleVideo}><>{isVideoEnabled ? <Video size={24} /> : <VideoOff size={24} />}</></Button>
            <Button variant="error" onClick={endCall}><PhoneOff size={24} /></Button>
          </div>
        </CardBody>
      </Card>
    </div>
  );
};

"use client";
import { useParams } from "next/navigation";

export default function ChatRoom() {
  const params = useParams();
  const roomId = params.roomId;

  return (
    <div>
      <h1>Room: {roomId}</h1>
      {/* VideoChat & TextChat components */}
    </div>
  );
}

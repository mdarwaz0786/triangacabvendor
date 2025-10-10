import { io } from "socket.io-client";

const SOCKET_URL = "http://145.223.18.56:4001";

export const socket = io(SOCKET_URL, {
  transports: ["websocket"],
  reconnection: true,
  autoConnect: false,
});

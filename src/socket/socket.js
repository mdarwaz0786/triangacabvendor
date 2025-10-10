import { io } from "socket.io-client";

const SOCKET_URL = "http://10.50.115.75:4001";

export const socket = io(SOCKET_URL, {
  transports: ["websocket"],
  reconnection: true,
});

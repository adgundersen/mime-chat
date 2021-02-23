const WebSocket = require("ws");

const wss = new WebSocket.Server({
  port: 8760
});

wss.on("connection", function connection(ws, req) {
  ws.on("message", function incoming(message) {

    console.log(message)
    if (message === 'no-token' || message === 'undefined') {
      ws.send('success');
    } else if (message instanceof Buffer) {
      // audio message

    } else {
      const parsed = JSON.parse(message);
    }

  });

  const ip = req.socket.remoteAddress;
  console.log("received connection from", ip);
});

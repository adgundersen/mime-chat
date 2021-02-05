const WebSocket = require("ws");

const testMessage = {
  content: 'Hello from test server!' ,
  context: 'test message',
  subContext: '',
  modifiers: 'ai',
  id: "0",
  time: 'test'
}
const wss = new WebSocket.Server({
  port: 8080
});

wss.on("connection", function connection(ws, req) {
  ws.on("message", function incoming(message) {
    console.log(message)
    // const parsed = JSON.parse(message)
    //   console.log(parsed)
  });

  const ip = req.socket.remoteAddress;
  console.log("received connection from", ip);
  ws.send(JSON.stringify(testMessage));
});

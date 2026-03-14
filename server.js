const http = require("http");

const PORT = 3333;

const server = http.createServer((req, res) => {

  const authHeader = req.headers["authorization"];

  if (!authHeader) {
    res.statusCode = 401;
    res.setHeader("Content-Type", "text/plain");
    res.end("Unauthorized");
  } else {
    res.statusCode = 200;
    res.setHeader("Content-Type", "text/plain");
    res.end("Authorization header received");
  }

});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
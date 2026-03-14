const http = require("http");
const fs = require("fs");

const PORT = 3333;

const server = http.createServer((req, res) => {
  try {

    // специально вызываем ошибку
    throw new Error("Test server error");

  } catch (error) {

    // записываем ошибку в файл
    const logMessage = `${new Date().toISOString()} - ${error.message}\n`;

    fs.appendFile("errors.log", logMessage, (err) => {
      if (err) {
        console.error("Failed to write log:", err);
      }
    });

    // ответ клиенту
    res.statusCode = 500;
    res.setHeader("Content-Type", "text/plain");
    res.end("Internal Server Error");
  }
});

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
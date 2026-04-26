import http from "http";

const users = [
  { name: "John", age: 20, id: 1 },
  { name: "Helen", age: 24, id: 2 },
  { name: "Jack", age: 17, id: 3 },
];

const products = [
  { title: "Burger", price: 200, id: 1 },
  { title: "Kebab", price: 250, id: 2 },
  { title: "Plov", price: 320, id: 3 },
];

const app = http.createServer((req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "http://localhost:5173");
  res.setHeader("Access-Control-Allow-Methods", "GET");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "  ") {
    res.writeHead(200);
    res.end();
    return;
  }

  try {
    if (req.method === "GET" && req.url === "/") {
      return res.end("Hello fs-14");
    }
    if (req.method === "GET" && req.url === "/users") {
      return res.end(
        JSON.stringify({
          data: users,
        }),
      );
    }
    if (req.method === "GET" && req.url === "/products") {
      return res.end(
        JSON.stringify({
          data: products,
        }),
      );
    }
  } catch (error) {
    res.statusCode = 400;
    res.end(error.message);
  }
});
const port = 5000;

app.listen(port, () => {
  console.log(`Server is on port ${port}`);
});

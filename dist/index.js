import http from "http";
const app = http.createServer((req, res) => {
    res.end("Hello World");
});
app.listen(3000, () => {
    console.log("Server is listening on port 3000");
});
//# sourceMappingURL=index.js.map
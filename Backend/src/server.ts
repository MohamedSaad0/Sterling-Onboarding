import app from "./app.js";

const PORT: number = 8000;

app.listen(PORT, () => {
  console.log(`Port number is ${PORT}`);
});

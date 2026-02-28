import express from 'express';
const app = express();
const PORT = 8080;

// Middleware to parse JSON bodies
app.use(express.json());

app.get('/', (req, res) => {
  res.send({ message: 'Server is up and running!' });
});

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});

import express from 'express';

const app = express();

app.use((req, res) => {
  res.status(200).send({ name: 'Вася' });
});

app.listen(3000, () => {
  console.log('Server listeting on port', 3000);
});

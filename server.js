const express = require('express');
const app = express();
const PORT = 8080;

app.use(express.json());

let sports = ['Soccer', 'Handball', 'Volleyball', 'Cricket', 'Swimming'];

function isValidId(id) {
  const n = Number(id);
  return Number.isInteger(n) && n >= 0 && n < sports.length;
}

app.get('/api/josephitems', (req, res) => {
  res.json(sports.map((name, index) => ({ id: index, sportName: name })));
});

app.get('/api/josephitems/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!isValidId(id)) return res.status(404).json({ error: 'Item not found' });
  res.json({ id, sportName: sports[id] });
});

app.post('/api/josephitems', (req, res) => {
  const { sportName } = req.body || {};
  if (typeof sportName !== 'string' || !sportName.trim())
    return res.status(400).json({ error: 'sportName is required (string)' });
  sports.push(sportName);
  const id = sports.length - 1;
  res.status(201).json({ id, sportName });
});

app.put('/api/josephitems/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!isValidId(id)) return res.status(404).json({ error: 'Item not found' });
  const { sportName } = req.body || {};
  if (typeof sportName !== 'string' || !sportName.trim())
    return res.status(400).json({ error: 'sportName is required (string)' });
  sports[id] = sportName;
  res.json({ id, sportName });
});

app.delete('/api/josephitems/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!isValidId(id)) return res.status(404).json({ error: 'Item not found' });
  const removed = sports.splice(id, 1)[0];
  res.json({ message: 'Deleted', deleted: { id, sportName: removed } });
});

app.listen(PORT, () => {
  console.log(`Application is listening on port ${PORT}`);
});

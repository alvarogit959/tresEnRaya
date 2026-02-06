const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const http = require('http');
const app = express();
app.use(cors());
app.use(express.json());
const server = http.createServer(app);
mongoose.connect('mongodb+srv://alvarod_db_user:ChangeMe@clustervending.o3ch2ve.mongodb.net/?appName=ClusterVending')
  .then(() => console.log('Mongo conectado'))
  .catch(err => console.log(err));





const scoreSchema = new mongoose.Schema({
  name: String,
  wins: { type: Number, default: 0 },
  losses: { type: Number, default: 0 }
});

const Score = mongoose.model('Scoretres', scoreSchema);



app.post('/scoretres', async (req, res) => {

  try {
    const { name, wins, losses } = req.body;
    let player = await Score.findOne({ name });
    if (!player) {
      player = new Score({ name, wins, losses });
    } else {
      player.wins += wins;
      player.losses += losses;
    }

    await player.save();

    res.json(player);

  } catch {
    res.status(500).json({ error: "Error guardando" });
  }

});



app.get('/scoretres', async (req, res) => {

  const scores = await Score.find().sort({ wins: -1 });
  res.json(scores);

});




const PORT = 5000;
server.listen(PORT, '0.0.0.0', () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});

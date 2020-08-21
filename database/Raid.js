const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost/raid', { useNewUrlParser: true, useUnifiedTopology: true });
mongoose.Promise = global.Promise;
mongoose.Promise = global.Promise;
const db = mongoose.connection;


db.once('open', () => {
  console.log(`Connected to MongoDB on ${db.host}:${db.port}`);
});

// Schema
const raidSchema = new mongoose.Schema({
  user: String,
  password: String,
  email: String,
  emergencyContact: {
    first: String,
    second: String,
  },
  lat: Number,
  lng: Number,
  time: Date,
  coordinates: {
    lat: Number,
    lng: Number,
    time: Date
  }
});

const Raid = mongoose.model('Raid', raidSchema);

// export model to be used
module.exports = Raid;
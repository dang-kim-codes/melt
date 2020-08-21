const mongoose = require('mongoose');
const faker = require('faker');
const Raid = require('./Raid.js');

const users = [];

const generateSeed = (n) => {
  for (let i = 0; i < n; i += 1) {
    const user = {
      user: 'kimdang',
      password: '1234',
      email: 'kimdang229@gmail.com',
      emergencyContact: {
        first: 'kimdang229@gmail.com',
        second: 'kennnndra@gmail.com',
      },
      lat: 41.21055054923502,
      lng: -74.75304431249998,
      coordinates: {
        lat: 36.169941,
        lng: -115.139832,
        time: 'Thurs Aug 20 2020 09:24:08 GMT-0700 (Pacific Daylight Time)'
      },
      time: 'Sat Jul 25 2020 09:24:08 GMT-0700 (Pacific Daylight Time)'
    }
    users.push(user);
  }
};

generateSeed(1);


const insertSeed = () => {
  Raid.create(users)
    .then(() => mongoose.disconnect());
};

insertSeed();
'use strict';
require('dotenv').config();
const db = require('../database/Raid.js'); // the model
const yelp = require('yelp-fusion');
const client = yelp.client(process.env.YELP_API_KEY)
const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;

const find = (req, res) => {
  // query database
  db.find({}, (err, results) => {
    if (err) {
      res.status(400).send('Error fetching data');
    } else {
      res.status(200).send(results);
      console.log('sucesss')
    }
  });
};

const post = (req, res) => {
  console.log('req.body', req.body);
  const { lat, lng, time} = req.body;
  db.create({
    lat: lat,
    lng:lng,
    time: time,
  }, (err, results) => {
    if (err) {
      res.status(400).send('Error creating data');
    } else {
      console.log('post success', results)
      res.status(201).send(results);
    }
  });
}

const sendsms = (req, res) => {
  res.header('Content-Type', 'application/json');
  const client = require('twilio')(accountSid, authToken);
  const emergencyContact = ['+14082508082']
  for (let i = 0; i < emergencyContact.length; i++) {
    client.messages
    .create({
      from: process.env.TWILIO_PHONE_NUMBER,
      to: emergencyContact[i],
      body: req.body.data
    })
    .then(() => {
      res.send(JSON.stringify({ success: true }));
    })
    .catch(err => {
      console.log(err);
      res.send(JSON.stringify({ success: false }));
    })
  }
}

const findLawyers = (req, res) => {
  const zipcode = req.params.zipcode;
  client.search({
    term: 'Immigration Lawyer',
    location: zipcode,
  }).then(response => {
    res.send(response.jsonBody.businesses);
  }).catch(e => {
    console.log(e);
  });

}

module.exports = {find, post, sendsms, findLawyers};
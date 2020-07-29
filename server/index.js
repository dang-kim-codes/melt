const env = require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const controller = require('./controller.js')
const port = 4444;
const cors = require('cors')

app.use(cors())
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));
app.use(express.static('./public'));

app.get('/raidMarkers', controller.find);
app.post('/raidMarkers', controller.post);
app.post('/sendsms', controller.sendsms);
app.get('/lawyers/:zipcode', controller.findLawyers);

app.listen(port, () => console.log(`\nlistening at http://localhost:${port}`));
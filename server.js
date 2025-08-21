const express = require('express');
const app = express();
const morgan = require('morgan');
const cors = require('cors');
const bodyParser = require('body-parser');
const { readdirSync } = require('fs');


app.use(morgan("dev"));
app.use(cors());
app.use(bodyParser.json());



readdirSync('./routes').map((c)=>app.use('/', require('./routes/'+c)));



const PORT = 5003;
app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
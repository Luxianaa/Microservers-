var express = require("express");
var app = express();

var db = require("./config/db");
var UserController = require('./controllers/UserController');
// parse application/json IMPORTANTEEEE
app.use(express.json());
// parse application/x-www-form-urlencoded
app.use(express.urlencoded({ extended: false })); //EEEE


app.use('/api/users', UserController);
module.exports = app;

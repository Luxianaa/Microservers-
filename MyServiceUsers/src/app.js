var express = require("express");
var app = express();

var db = require("./config/db");
var UserController = require('./controllers/UserController');

app.use('/api/users', UserController);
module.exports = app;

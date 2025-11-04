var app = require("./app");
var port = process.env.PORT || 3000;
// var logger = require("./config/log");

var server = app.listen(port, function () {
  console.log("Express escucha por el puerto" + port);
//   logger.info("Express server for Users listening on port" + port);
  console.log("http://localhost:" + port + "/");
});

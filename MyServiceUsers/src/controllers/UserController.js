var express = require("express");
var router = express.Router();
var User = require("../models/User"); 
var bcrypt = require("bcryptjs");

//CRUD

//Crear usuario
router.post("/", function (req, res) {
  var hashPass = bcrypt.hashSync(req.body.password, 7);
  console.log(req.body.email);
  User.findOne({ email: req.body.email }).then((userExists) => {
    if (userExists) {
      console.log("El Correo ya existe", userExists);
      return res.status(500).send({ message: "El Correo ya existe" });
    } else {
      const newUser = new User({
        name: req.body.name,
        lastName: req.body.lastName,
        email: req.body.email,
        password: hashPass,
        DateCreate: req.body.DateCreate,
        state: "active",
      });
      newUser.save();
      console.log("CREATED");
      return res.status(200).send(req.body);
    }
  });
});

module.exports = router;

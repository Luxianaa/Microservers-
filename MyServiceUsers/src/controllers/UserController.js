var express = require("express");
var router = express.Router();
var User = require("../models/User");
var bcrypt = require("bcryptjs");
const user = require("../models/User");

//CRUD

// GET Lista completa de users
router.get("/", function (req, res) {
  User.find()
    .exec()
    .then((usersList) => {
      res.status(200).send(usersList);
    });
});
// GET Con id especidfica
router.get('/:id', function (req, res) {
  console.log(req.params.id);
  User.findById(req.params.id)
    .exec()
    .then(userID => {
        console.log(userID);
        return res.status(200).send(userID);
    });
});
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
        dateCreate: req.body.dateCreate,
        state: "active",
      });
      newUser.save();
      console.log("CREATED");
      return res.status(200).send(req.body);
    }
  });
});

module.exports = router;

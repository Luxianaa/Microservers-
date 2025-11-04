const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  lastName: { type: String, required: false },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  dateCreate: { type: Date, default: Date.now },
  state: { type: String, default: "active" },
});

module.exports = mongoose.model("User", UserSchema);

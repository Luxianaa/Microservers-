const mongoose = require("mongoose");
mongoose
  .connect("mongodb://localhost:27017/db_users")
  .then(() => console.log("Exito al conectar a MongoDB"))
  .catch((error) =>
    console.log("No se pudo establecer conexion con la base de datos", error)
  );

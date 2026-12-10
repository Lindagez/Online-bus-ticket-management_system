
const mongoose = require("mongoose");

const dbUrl = ""
let connect = () => {
  return mongoose.connect(
    dbUrl,
    { useNewUrlParser: true }
  );
};

module.exports = connect;



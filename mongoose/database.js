const mongoose = require("mongoose");

require("dotenv").config();
const dns = require("dns");

dns.setServers(["8.8.8.8"]);
const connection = mongoose.connect(process.env.MONGO_URL);

module.exports = {
  connection,
};

const mongoose = require("mongoose");

const formSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
  phone: {
    type: Number,
    required: true,
  },
  grade: {
    type: String,
    required: true,
  },
});

const formModel = mongoose.model("data", formSchema);

module.exports = formModel;
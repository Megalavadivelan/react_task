const formModel = require("../model/formModel");

const formdata = async (data) => {
  try {
    const result = await formModel.create(data);
    return result;
  } catch (error) {
    throw error;
  }
};

const getData = async () => {
  try {
    const result = await formModel.find();
    return result;
  } catch (error) {
    throw error;
  }
};

module.exports = {
  formdata,
  getData,
};
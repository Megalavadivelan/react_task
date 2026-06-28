const formservice = require("../services/formservice");

const createdata = async (req, res) => {

  console.log(req.body);
console.log(typeof req.body);

  try {
    console.log("Received Data:", req.body);

    const result = await formservice.formdata(req.body);

    return res.status(201).json({
      success: true,
      message: "Data stored successfully",
      data: result,
    });
  } catch (error) {
    console.error("Create Data Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};


const getdata = async (req, res) => {
  try {
    const result = await formservice.getData();

    return res.status(200).json({
      success: true,
      count: result.length,
      data: result,
    });
  } catch (error) {
    console.error("Get Data Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Internal Server Error",
    });
  }
};

module.exports = {
  createdata,
  getdata,
};
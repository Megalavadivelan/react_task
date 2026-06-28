// const express = require("express")
// const db = require("./src/database/config")
// const app = express()
// const formrouter = require("./src/router/formrouter")
// // const bodyParser = require("body-parser")
// const cors = require("cors")
// app.use(express.json());
// app.use(cors())
// // app.use(bodyParser.json())
// app.use("/form", formrouter);
// db.on("open",()=>{
//     app.listen(2121,()=>{
//         console.log("Db is connected to the 2121 port");
//     })
// })
// db.on("error",()=>{
//     console.log("Error in Connecting DB");
// })


const express = require("express");
const cors = require("cors");
const db = require("./src/database/config");
const formrouter = require("./src/router/formrouter");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/form", formrouter);

db.on("open", () => {
  app.listen(2121, () => {
    console.log("Server running on port 2121");
  });
});

db.on("error", () => {
  console.log("DB Connection Error");
});
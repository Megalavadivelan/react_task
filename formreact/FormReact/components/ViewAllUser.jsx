import "../style/ViewAllUser.css";
import { useEffect, useState } from "react";
import axios from "axios";
import Table from "./table";
import Card from "./Card";
// console.log("workinggggggggg")
function ViewAllUser() {
  return (
    <>
      <div className="table-view">
        <Table />
      </div>
      <div className="card-view">
        <Card />
      </div>
    </>
  
  );
}
export default ViewAllUser;

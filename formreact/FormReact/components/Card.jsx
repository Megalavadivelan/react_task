import "../style/Card.css";
import { useEffect, useState } from "react";
import axios from "axios";


// console.log("workinggggggggg")
function Card() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:2121/form/get"
      );

      console.log(response.data);

      if (response.data && response.data.data) {
        setUsers(response.data.data);
      } else {
        setUsers([]);
      }
    } catch (error) {
      console.log("Error:", error);
      setUsers([]);
    }
  };

  return (

   <div className="card-container">
      {users.map((user, index) => (
        <div className="user-card" key={index}>
          <h3>{user.name}</h3>
          <p>
            <strong>Email:</strong> {user.email}
          </p>
          <p>
            <strong>Age:</strong> {user.age}
          </p>
          <p>
            <strong>Phone</strong> {user.phone}
          </p>
           <p>
            <strong>Grade:</strong> {user.grade}
          </p>
        </div>
      ))}
    </div>
  )

}

export default Card;

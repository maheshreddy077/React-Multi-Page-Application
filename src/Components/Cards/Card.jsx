import React, { useState } from "react";
import "./Card.css";

const Card = () => {
  const [Name, setName] = useState("");
  const [Email, setEmail] = useState("");
  const [College, setCollege] = useState("");

  const [data, setdata] = useState([]);
  //   const [disp, setdisp] = useState("none");

  let change = (e) => {
    e.preventDefault();

    if (Name == "" || Email == "" || College == "") {
      alert("Enter All Fields Completely!!");
    } else {
      let copyData = [...data];
      copyData.push({
        n: Name,
        em: Email,
        c: College,
      });
      setdata(copyData);
      setName("");
      setEmail("");
      setCollege("");
    }
  };

  let del = (ind) => {
    let copyData = [...data];
    copyData.splice(ind, 1);
    setdata(copyData);
  };

  return (
    <div className="card-container">
      <div className="form">
        <form onSubmit={(e) => change(e)}>
          Enter Details :
          <input
            value={Name}
            onChange={(e) => setName(e.target.value)}
            type="text"
            placeholder="Enter Name"
          />
          <input
            value={Email}
            onChange={(e) => setEmail(e.target.value)}
            type="text"
            placeholder="Enter Email"
          />
          <input
            value={College}
            onChange={(e) => setCollege(e.target.value)}
            type="text"
            placeholder="Enter College Name"
          />
          <button type="submit">Submit</button>
        </form>
      </div>
      <div className="cards">
        {data.map((e, i) => {
          let { n, em, c } = e;
          return (
            <div key={i} className="details">
              <h4>{i + 1}.</h4>
              <h4>Name : {n}</h4>
              <h4>Email : {em}</h4>
              <h4>CollegeName : {c}</h4>
              <button onClick={(i) => del(i)}>Delete</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Card;

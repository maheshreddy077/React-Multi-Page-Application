import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [firstName, setFirst] = useState("");
  const [LastName, setLast] = useState("");
  const [Email, setEmail] = useState("");
  const [Contact, setcontact] = useState("");
  const [Address, setAddress] = useState("");

  const [disp, setdisp] = useState("none");
  const [user, setuser] = useState({});

  let click = () => {
    if (
      firstName == "" ||
      LastName == "" ||
      Email == "" ||
      Contact == "" ||
      Address == ""
    ) {
      alert("Enter Full details");
    }
    setuser({
      fn: firstName,
      ln: LastName,
      em: Email,
      cn: Contact,
      add: Address,
    });
    setdisp("block");
  };

  let reset = () => {
    setdisp("none")
    setFirst("");
    setLast("");
    setEmail("");
    setcontact("");
    setAddress("");
  };

  return (
    <div className="contact-container">
      <div className="contact">
        <input
          value={firstName}
          onChange={(e) => setFirst(e.target.value)}
          type="text"
          placeholder="Enter FirstName :"
        />
        <input
          value={LastName}
          onChange={(e) => setLast(e.target.value)}
          type="text"
          placeholder="Enter LastName :"
        />
        <input
          value={Email}
          onChange={(e) => setEmail(e.target.value)}
          type="text"
          placeholder="Enter Email :"
        />
        <input
          value={Contact}
          onChange={(e) => setcontact(e.target.value)}
          type="text"
          placeholder="Enter Contact :"
        />
        <input
          value={Address}
          onChange={(e) => setAddress(e.target.value)}
          type="text"
          placeholder="Enter Address :"
        />
        <div className="btns">
          <button onClick={click}>Submit</button>
          <button onClick={reset}>Rest</button>
        </div>
        <h1 style={{ display: disp }}>
          Hello {firstName+""+LastName} Thank you for Visiting us we will call you on contact
        </h1>
      </div>
    </div>
  );
};

export default Contact;

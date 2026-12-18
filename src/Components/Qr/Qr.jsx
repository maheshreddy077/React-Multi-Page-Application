import React, { useState } from "react";
import "./Qr.css";

const Qr = () => {
  const [qrvalue, setqrvalue] = useState("");
  const [value, setvalue] = useState("");
  const [disp, setdisp] = useState("none");

  let img_url = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrvalue}`;

  let sub = () => {
    if (value == "" || !isNaN(value)) {
      alert("Enter string value");
    } else {
      setqrvalue(value);
      setvalue("");
      setdisp("block");
    }

    setTimeout(() => {
      setdisp("none");
    }, 5000);
  };

  return (
    <div className="qr-container">
      <div className="qr">
        Enter Here !!
        <input
          value={value}
          onChange={(e) => setvalue(e.target.value)}
          type="text"
          placeholder="Enter the vlaue"
        />
        <button onClick={sub}>Submit</button>
        <img style={{ display: disp }} src={img_url} alt="loaddinggg" />
      </div>
    </div>
  );
};

export default Qr;

import React, { useEffect, useState } from "react";
import "./Clock.css";

const Clock = () => {
  const [time, settime] = useState(new Date());
  const [zone, setzone] = useState("");

  useEffect(() => {
    setInterval(() => {
      settime(new Date());
    }, 1000);
    if (time >= 12) {
      setzone("PM");
    } else {
      setzone("AM");
    }
  });
  return (
    <div className="clock-container">
        <h2>Digital Clock !!!</h2>
      <div className="clock">
        <h1>
          {time.getHours()-12   }:{time.getMinutes()}:{time.getSeconds()}:{zone}
        </h1>
      </div>
    </div>
  );
};

export default Clock;

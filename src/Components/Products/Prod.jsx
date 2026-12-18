import React, { createContext, useContext, useEffect, useState } from "react";
import "./Prod.css";
import { context } from "../../App";

const Prod = () => {
let {data,addtocart} = useContext(context);
  return (
    <div className="prod-container">
      <div className="cards">
        {data.map((e, i) => {
          let { id, price, title, description, category, image } = e;
          return (
            <div className="card">
              <h1>{id}.</h1>
              <h3>{title}</h3>
              <p>{description}</p>
              <img src={image} alt="loadiggg" />
              <h3>${price}</h3>
              <h3>{category}</h3>
              <button onClick={()=>addtocart(e)}>Add to cart</button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Prod;

import React, { useContext } from "react";
import "./Cart.css";
import { context } from "../../App";

const Cart = () => {
  let { atc, del } = useContext(context);
  const amount = atc.reduce((total, item) => total + item.price, 0);
  return (
    <div className="cart-container">
      <div className="cart">
        <table>
          <thead>
            <tr>
              <th>Slno:</th>
              <th>Title</th>
              <th>Category</th>
              <th>image</th>
              <th>price</th>
              <th>Remove from Cart !!</th>
            </tr>
          </thead>
          {atc.map((e, i) => {
            let { title, category, image, price } = e;
            return (
              <tbody key={i}>
                <tr>
                  <th>{i + 1}.</th>
                  <th>{title}</th>
                  <th>{category}</th>
                  <th>
                    <img src={image} alt="loaddingg" />
                  </th>
                  <th>${price}</th>
                  <th>
                    <button onClick={(i) => del(i)}>delete</button>
                  </th>
                </tr>
              </tbody>
            );
          })}
        </table>
      </div>
      <h1>Total Amount : ${amount}</h1>
    </div>
  );
};

export default Cart;

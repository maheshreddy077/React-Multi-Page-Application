import React, { createContext, useEffect, useState } from "react";
import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Nav from "./Components/Nav/Nav";
import Home from "./Components/Home/Home";
import Contact from "./Components/Contact/Contact";
import Clock from "./Components/Clock/Clock";
import Card from "./Components/Cards/Card";
import Qr from "./Components/Qr/Qr";
import Prod from "./Components/Products/Prod";
import Cart from "./Components/Cart/Cart";
import axios from "axios";

export let context = createContext();

const App = () => {
  let [data, setdata] = useState([]);
  let task = async () => {
    let data = await axios.get("https://fakestoreapi.com/products");
    setdata(data.data);
  };

  useEffect(() => {
    task();
  }, []);

  let [atc, setatc] = useState([]);

  let addtocart = (e) => {
    if (confirm("Add to cart ??")) {
      if (atc.includes(e)) {
        alert("item already present in cart");
      } else {
        let copData = [...atc];
        copData.push(e);
        setatc(copData);
      }
    }
  };

  let del = (ind) => {
    if (confirm("Confirm ?? delete from the cart")) {
      let copyData = [...atc];
      copyData.splice(ind, 1);
      setatc(copyData);
    }
  };

  return (
    <div className="app-container">
      <context.Provider value={{ del, data, atc, addtocart }}>
        <BrowserRouter>
          <Nav />
          <Routes>
            <Route path="/" element={<Home/>} />
            <Route path="/Contact" element={<Contact />} />
            <Route path="/Clock" element={<Clock/>} />
            <Route path="/Card" element={<Card/>} />
            <Route path="/Qr" element={<Qr/>} />
            <Route path="/Products" element={<Prod/>} />
            <Route path="/Cart" element={<Cart/>} />
          </Routes>
        </BrowserRouter>
      </context.Provider>
    </div>
  );
};

export default App;

import React from "react";
import { createRoot } from "react-dom/client";
import Navbar from "./navbar.jsx";
import "./style.css";
import Image from "./image.jsx";
import Content from "./content.jsx";
import Footer from "./Footer.jsx";

const Main = () => {
  return (
    <>
      <Navbar />
   <Image/>
   <Content/>
   <Footer/>
    </>
  );
};

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Main />
  </React.StrictMode>
);
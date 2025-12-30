import React from "react";
import Navbar from "./components/Navbar";
import Menu from "./components/Menu";
import About from "./components/About";
import Footer from "./components/Footer";
export default class Kfcfile extends React.Component {
  render() {
    return <>
    <Navbar />
    <Menu/>
    <About/>
    <Footer/>
    </>;
  }
}

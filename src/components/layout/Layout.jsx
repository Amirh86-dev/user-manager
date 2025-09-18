import React from "react";
import Navbar from "../navbar/Navbar";
import { Container } from "@mui/material";

const Layout = ({ children }) => {
  return (
    <>
      <Navbar />
      <Container fixed style={{marginTop:"2rem"}}>{children}</Container>
    </>
  );
};

export default Layout;

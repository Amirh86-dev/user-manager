import React from "react";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import { useNavigate } from "react-router-dom";

const Navbar = () => {
  let navigate = useNavigate();

  const changePageToCreateUser = () => {
    navigate("/createUser");
  };

  const changePageToHome = () => {
    navigate("/");
  };

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static">
        <Toolbar>
          <Typography style={{cursor:"pointer"}} onClick={changePageToHome} variant="h6" component="div" sx={{ flexGrow: 1 }}>
            User Management
          </Typography>
          <Button variant="outlined" color="inherit" onClick={changePageToCreateUser}>
            create New User
          </Button>
        </Toolbar>
      </AppBar>
    </Box>
  );
};

export default Navbar;

import {
  Alert,
  AlertTitle,
  Button,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import { postOneUser } from "../../services/Api";

const CreateUser = () => {
  const [user, setUser] = useState({ fristName: "", lastName: "", email: "" });
  const [isSend, setIsSend] = useState(false);

  const inputChangeHandler = (event) => {
    setUser((per) => {
      return { ...per, [event.target.name]: event.target.value };
    });
  };

  const postUserHandler = () => {
    postOneUser(user, setIsSend);
    setTimeout(() => {
      setIsSend(false);
    }, 5000);
    setUser({ fristName: "", lastName: "", email: "" });
  };

  return (
    <div>
      {isSend ? (
        <Alert severity="success">
          <AlertTitle>Success</AlertTitle>
          This is a success Alert with an encouraging title.
        </Alert>
      ) : (
        <></>
      )}
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, lg: 6 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              marginTop: "2.5rem",
            }}
          >
            <Typography
              className="mb-4"
              align="center"
              variant="h3"
              component="h2"
            >
              User Information
            </Typography>
            <div>
              <TextField
                className="mb-2"
                value={user.fristName}
                name="fristName"
                onChange={inputChangeHandler}
                label="Frist Name"
                variant="outlined"
                style={{ width: "100%" }}
              />
              <TextField
                className="mb-2"
                value={user.lastName}
                name="lastName"
                onChange={inputChangeHandler}
                label="Last Name"
                variant="outlined"
                style={{ width: "100%" }}
              />
              <TextField
                className="mb-4"
                value={user.email}
                name="email"
                onChange={inputChangeHandler}
                label="Emai"
                variant="outlined"
                style={{ width: "100%" }}
              />
            </div>
            <Button variant="contained" onClick={postUserHandler}>
              Add User
            </Button>
          </div>
        </Grid>
        <Grid size={{ xs: 12, lg: 6 }}>
          <img
            src="/assets/images/Sandy_Bld-02_Single-06.jpg"
            alt=""
            style={{ width: "100%", height: "500px" }}
          />
        </Grid>
      </Grid>
    </div>
  );
};

export default CreateUser;

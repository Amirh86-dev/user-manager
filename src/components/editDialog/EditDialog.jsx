import * as React from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";

const EditDialog = ({
  show,
  handleClose,
  inputChangeHandler,
  submitHandler,
  inputValue,
}) => {
  return (
    <React.Fragment>
      <Dialog open={show} onClose={handleClose}>
        <DialogTitle> {"Edit User"} </DialogTitle>
        <DialogContent>
          <DialogContentText>
            Please fill in the fields to update the user.
          </DialogContentText>
          <form onSubmit={(e) => e.preventDefault()}>
            <TextField
              required
              margin="dense"
              id="frist-Name"
              name="fristName"
              value={inputValue.fristName}
              onChange={inputChangeHandler}
              label="Frist Name"
              type="text"
              fullWidth
              variant="standard"
            />
            <TextField
              required
              margin="dense"
              id="last-Name"
              name="lastName"
              value={inputValue.lastName}
              onChange={inputChangeHandler}
              label="Last Name"
              type="text"
              fullWidth
              variant="standard"
            />
            <TextField
              required
              margin="dense"
              id="email"
              name="email"
              value={inputValue.email}
              onChange={inputChangeHandler}
              label="Email Address"
              type="email"
              fullWidth
              variant="standard"
            />
          </form>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={submitHandler}>Subscribe</Button>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
};

export default EditDialog;

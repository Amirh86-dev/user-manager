import * as React from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

const UserBox = ({
  fristName,
  LastName,
  email,
  handleOpenDeleteModal,
  handleOpenEditModal,
}) => {
  return (
    <Card
      sx={{ width: "100%" }}
      style={{ display: "flex", justifyContent: "space-between",flexWrap:"wrap" }}
    >
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {`${fristName} ${LastName}`}
        </Typography>
        <Typography variant="body2" sx={{ color: "text.secondary" }}>
          {email}
        </Typography>
      </CardContent>
      <CardActions
        style={{ display: "flex", flexWrap: "wrap"}}
      >
        <Button
          variant="contained"
          color="error"
          endIcon={<DeleteIcon />}
          onClick={handleOpenDeleteModal}
        >
          Delete
        </Button>
        <Button
          variant="contained"
          endIcon={<EditIcon />}
          onClick={handleOpenEditModal}
        >
          Edit
        </Button>
      </CardActions>
    </Card>
  );
};

export default UserBox;

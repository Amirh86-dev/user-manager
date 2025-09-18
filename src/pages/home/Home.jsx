import React, { useEffect, useState } from "react";
import UserBox from "../../components/userBox/UserBox";
import { Grid } from "@mui/material";
import DeleteDialog from "../../components/deleteDialog/DeleteDialog";
import EditDialog from "../../components/editDialog/EditDialog";
import { deleteOneUser, getAllUsers, updateOneUser } from "../../services/Api";

const Home = () => {
  const [users, setUsers] = useState([]);
  const [newInfo, setNewInfo] = useState({
    fristName: "",
    lastName: "",
    email: "",
  });
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [editModalOpen, setEditModalOpen] = useState(false);
  const [userId, setUserId] = useState("");

  useEffect(() => {
    getAllUsers(setUsers);
  }, [deleteModalOpen, editModalOpen]);

  const clickToOpenDeleteModal = (id) => {
    setUserId(id);
    setDeleteModalOpen(true);
  };
  const clickToCloseDeleteModal = () => {
    setDeleteModalOpen(false);
  };
  const clickToDeleteUserDeleteModal = () => {
    deleteOneUser(userId, setUserId);
    setDeleteModalOpen(false);
  };

  const clickToOpenEditModal = (id) => {
    setUserId(id);
    setNewInfo(users.filter((user) => user.id === id)[0]);
    setEditModalOpen(true);
  };
  const clickToCloseEditModal = () => {
    setEditModalOpen(false);
  };
  const editInputChangeHandler = (event) => {
    setNewInfo((per) => {
      return { ...per, [event.target.name]: event.target.value };
    });
  };
  const editSubmitClickHandler = (event) => {
    updateOneUser(userId, newInfo, setUserId);
    setEditModalOpen(false);
  };

  return (
    <div>
      <DeleteDialog
        show={deleteModalOpen}
        handleClose={clickToCloseDeleteModal}
        handleDelte={clickToDeleteUserDeleteModal}
      />
      <EditDialog
        show={editModalOpen}
        handleClose={clickToCloseEditModal}
        inputChangeHandler={editInputChangeHandler}
        submitHandler={editSubmitClickHandler}
        inputValue={newInfo}
      />
      <Grid container spacing={4}>
        {users.map((user, index) => (
          <Grid size={12} key={user.id}>
            <UserBox
              fristName={user.fristName}
              LastName={user.lastName}
              email={user.email}
              handleOpenDeleteModal={(e) => {
                clickToOpenDeleteModal(user.id);
              }}
              handleOpenEditModal={(e) => {
                clickToOpenEditModal(user.id);
              }}
            />
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default Home;

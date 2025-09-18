export const getAllUsers = async (setState) => {
  await fetch("http://localhost:8000/users")
    .then((res) => res.json())
    .then((data) => setState(data));
};

export const postOneUser = async (user, setState) => {
  await fetch("http://localhost:8000/users", {
    method: "POST",
    body: JSON.stringify(user),
  }).then((res) => (res.ok ? setState(true) : setState(false)));
};

export const deleteOneUser = async (userId, setState) => {
  await fetch(`http://localhost:8000/users/${userId}`, {
    method: "DELETE",
  })
  // .then((res) => setState(""));
};

export const updateOneUser = async (userId, user, setState) => {
  await fetch(`http://localhost:8000/users/${userId}`, {
    method: "PUT",
    body: JSON.stringify(user),
  })
  // .then((res) => setState(""));
};

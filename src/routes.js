import Home from "./pages/home/Home";
import CreateUser from "./pages/createUser/CreateUser";

const routes = [
  { path: "/", element: <Home /> },
  { path: "/createUser", element: <CreateUser /> },
];

export default routes;

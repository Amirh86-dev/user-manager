import React from "react";
import { useRoutes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import routes from "./routes";

const App = () => {
  const router = useRoutes(routes);

  return <Layout>{router}</Layout>;
};

export default App;

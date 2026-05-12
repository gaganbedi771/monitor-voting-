import React, { useContext } from "react";
import Header from "./components/Header";
import Form from "./components/Form";
import CandidateList from "./components/CandidateList";
import { AppContext } from "./store/AppContextProvider";

const App = () => {
  return (
    <>
      <Header></Header>
      <Form></Form>
      <CandidateList></CandidateList>
    </>
  );
};

export default App;

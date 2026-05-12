import React, { createContext, useState } from "react";

export const AppContext = createContext();

const AppContextProvider = (props) => {
  const candidateList = [
    {
      id: 1,
      name: "Alice",
    },
    {
      id: 2,  
      name: "Bob",
    },
    {
      id: 3,
      name: "Charlie",
    },
  ];

  const [votes, setVotes] = useState([]);

  const addVote = (studentName, candidateName) => {
    const newVote = {
      studentName,
      candidateName,
    };
    setVotes((previosVotes) => {
      return [...previosVotes, newVote];
    });
  };

  const deleteVote = (studentName, candidateName) => {
    setVotes((previosVotes) => {
      return previosVotes.filter(
        (vote) => !(vote.studentName === studentName && vote.candidateName === candidateName)
      );
    });
  };

  return (
    <AppContext.Provider value={{ candidateList, votes, addVote,deleteVote }}>
      {props.children}
    </AppContext.Provider>
  );
};

export default AppContextProvider;

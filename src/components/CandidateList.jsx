import React, { useContext } from "react";
import CandidateVote from "./CandidateVote";
import { AppContext } from "../store/AppContextProvider";

const CandidateList = () => {
  const { candidateList } = useContext(AppContext);
  return (
    <div className="candiate-section">
      <h3>CANDIDATES</h3>

      <div className="candidates-list">
        {candidateList.map((candidate) => {
          return (
            <CandidateVote
              key={candidate.id}
              candidateName={candidate.name}
            ></CandidateVote>
          );
        })}
      </div>
    </div>
  );
};

export default CandidateList;

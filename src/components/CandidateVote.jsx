import React, { useContext } from "react";
import { AppContext } from "../store/AppContextProvider";

const CandidateVote = (props) => {
  const { votes, deleteVote } = useContext(AppContext);
  const candidateVotes = votes.filter(
    (vote) => vote.candidateName === props.candidateName,
  );

  return (
    <div className="candidate-card">
      <h4 className="candidate-name">{props.candidateName} </h4>
      <p className="vote-count">Votes: {candidateVotes.length}</p>

      {candidateVotes.map((vote, index) => {
        return (
          <div className="voters-list">
            <p className="voter-row" key={index} id={vote.studentName}>
              <span className="voter-name">{vote.studentName}</span>
              <button
                className="delete-btn"
                onClick={() =>
                  deleteVote(vote.studentName, props.candidateName)
                }
              >
                Delete
              </button>
            </p>
          </div>
        );
      })}
    </div>
  );
};

export default CandidateVote;

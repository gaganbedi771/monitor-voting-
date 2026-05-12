import React, { useContext } from "react";
import {AppContext} from "../store/AppContextProvider";

const Form = () => {
  const { addVote,candidateList } = useContext(AppContext);

  const submitHandler = (e) => {
    e.preventDefault();
    const studentName = e.target.StudentName.value;
    const candidateName = e.target.candidateName.value;
    addVote(studentName, candidateName);
    e.target.StudentName.value = "";
    e.target.candidateName.value = "";
  };
  return (

      <form className="vote-form" onSubmit={submitHandler}>
        <label htmlFor="StudentName">Student Name:</label>
        <input
          type="text"
          id="StudentName"
          name="StudentName"
          placeholder="Enter Your Name"
        ></input>

        <label htmlFor="candidateName">Choose Monitor</label>
        <select defaultValue="" required id="candidateName" name="candidateName">
          <option value=""  disabled>
            Select{" "}
          </option>

          {candidateList.map((candidate) => {
            return (
              <option key={candidate.id} value={candidate.name}>
                {candidate.name}
              </option>
            );
          })}
        </select>

        <button type="submit">Vote</button>
      </form>

  );
};

export default Form;

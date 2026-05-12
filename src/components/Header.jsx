import React,{useContext} from 'react'
import {AppContext} from '../store/AppContextProvider';

const Header = () => {
  const {votes}=useContext(AppContext);

  return (
    <header>
    <h2>Class Monitor Vote</h2>
    <p>Total Votes: {votes.length}</p>
    </header>
  )
}

export default Header
import { useState } from 'react'
function App(){
  let[userIdea,setUserIdea]=useState('');
  function updateUserIdea(event){
    if(event.target.value!='' )
    setUserIdea(event.target.value);

  }

  function checkIdea(){

  }

   return(
    <>
    <h1>Ship it or Skip it</h1>
    <p>Enter your Idea</p>
    <input
    onChange={updateUserIdea}
     placeholder='your idea...'></input>
    <button onClick={checkIdea}>check</button>
    </>

   )
}
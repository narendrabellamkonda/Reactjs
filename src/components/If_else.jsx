import React,{useState} from 'react'

const If_else = () => {
    const[state,setState]=useState(false)
    let message=""


    if (state){
        message=<h1>Welcome to dashboard</h1>
    }
    else{
        message=<h1>Please Login</h1>
    }

    function toggle(){
        setState(!state)
    }
  return (
    <>
    <h1>{message}</h1>
    <button onClick={toggle}>click</button>
    </>
  )
}

export default If_else
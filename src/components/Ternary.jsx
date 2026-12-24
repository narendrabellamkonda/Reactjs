import React ,{useState} from 'react'

const Ternary = () => {
    const [state,setState]=useState(false)

    function toggle(){
        setState(!state)
    }
  return (
    <>
    <h1>{state ? "WELCOME TO DASHBOARD PAGE":"PLEASE LOGIN"}</h1>
    <button onClick={toggle}>{state ? "logout":"login"}</button>
    </>
  )
}

export default Ternary
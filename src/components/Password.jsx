import React ,{useState} from 'react'

const Password = () => {
    const [show,setShow]=useState(false)

    function toggle(){
        setShow(!show)
    }
  return (
    <>
    <input type={show ? "text":"password"}/>
    <button onClick={toggle}>{show ? "Hide":"Show"}</button>
    </>
  )
}

export default Password
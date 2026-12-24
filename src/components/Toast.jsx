import React from 'react'
import { toast,ToastContainer } from 'react-toastify'

const Toast = () => {
    function abc(){
        toast.success("Hello")
    }
  return (
    <>
    <ToastContainer/>
    <button onClick="{abc}">Click</button>
    </>
  )
}

export default Toast
import React,{useState} from 'react'

const LogicalAnd = () => {
    const [show,setShow]=useState(false)


    function toggle(){
        setShow(!show)
    }
  return (
    <>
    <img src="https://image.vandenborre.be/WEB/images/products/superzoom/samsung_glx-s26-ultra-5g-512gb-pr_7632355_1.jpg" height={"200px"} width={"200px"}/>

    <h2>Samsung S26 Ultra</h2>
    <h2>Price:125000-/-</h2>
    <button onClick={toggle}>{show ? "SeeLess":"SeeMore"}</button>
    {
        show && <div>
            <h1>Specs</h1>
            <h2>Snapdragon 8 Gen5</h2>
            <h3>200Mp</h3>
            <h3>Snapdragon</h3>
            <h3>battery 70000</h3>
            <h3>Display Amoled 4k</h3>
        </div>
    }
    </>
  )
}

export default LogicalAnd
import React from 'react'

const LogicalOr = () => {
    let users=[
        {id:1,name:"suresh",image:"https://th.bing.com/th/id/OIP.WnfEkyiFdct7x48CeE_R3gHaHa?w=217&h=217&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"},
        {id:2,name:"priya",image:"null"},
        {id:3,name:"Pawan",image:"https://th.bing.com/th/id/OIP.69Uf7oJm4oddlrJyo4R_wAHaHa?w=203&h=203&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"}
    ]
  return (
    <>
    <h1>Users</h1>
    {
        users.map((x)=>{
            return(
            <div>
            <h1>ID:{x.id}</h1>
            <h1>Name:{x.name}</h1>
            <img src={x.image || "https://static.wixstatic.com/media/ebacf9_67e50cf8241640e896b323f8e7adfa47~mv2.png/v1/crop/x_8,y_0,w_504,h_580/fill/w_337,h_388,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/No%20man%20photo%20available.png" }height={"200px"} width={"200px"}/>
            </div>
            )
        })
    }
    </>
  )
}

export default LogicalOr
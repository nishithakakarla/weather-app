import axios from 'axios'
import React, { useState,useEffect, use } from 'react'
import { useNavigate,Link } from 'react-router-dom'

const GetUsers = () => {
    let[users,setUsers]=useState([])

    let api_base_url="http://localhost:4040/users";

    //storing axios method so we can call as many times as we want.

    let getUsersData= ()=>{
        axios.get(api_base_url)
        //  console.log();
         .then(response=>{
             console.log(response.data)
             setUsers(response.data)
         })
    }
    useEffect(()=>{
        getUsersData();

        //normally calling axios method 

        // let api=axios.get("http://localhost:4040/users");
        // console.log(api);
        // api.then(response=>{
        //     console.log(response.data)
        //     setUsers(response.data)
        // })
    },[])
    let deletes=(id)=>{
        console.log(id);
        axios.delete(`${api_base_url}/${id}`)
        .then(()=>getUsersData());
        // .then(()=>{
        //     axios.get(api_base_url)
        //     .then((response)=>setUsers(response.data))
        // })

        //using filter condition

        /*.then(()=>{
            setUsers(prevUsers=>prevUsers.filter(user=>user.id!==id))
        })*/
    }
            {/* <Link to="/add"><button>Add+</button></Link> */}

    let navigate=useNavigate();
    let theadData=["id","name","username","email","operations"];
  return (
    <div className="page-container">
  <button className="add-btn" onClick={()=>navigate("/add")}>Add+</button>

  <table>
    <thead>
      <tr>{theadData.map((thead,index)=><th key={index}>{thead}</th>)}
      </tr>
    </thead>
    <tbody>
      {users.map((user,index)=>(
        <tr key={user.id}>
          <td>{index+1}</td>
          <td>{user.name}</td>
          <td>{user.username}</td>
          <td>{user.email}</td>
          <td>
            <Link to={`/editusers/${user.id}`}>
              <button className="edit-btn">Edit</button>
            </Link>
            <button className="delete-btn" onClick={()=>deletes(user.id)}>
              Delete
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

  )
}

export default GetUsers
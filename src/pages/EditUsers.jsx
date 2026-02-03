import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'

const EditUsers = () => {
  let [editUserData,setEditUserData]=useState({name:"",username:""});
  let {id}=useParams();
  let navigate=useNavigate();
  useEffect(()=>{
    axios.get(`http://localhost:4040/users/${id}`)
    .then((response)=>setEditUserData(response.data))
  },[])
  let values=(e)=>{
    setEditUserData({...editUserData,[e.target.name]:e.target.value})
  }
  console.log(editUserData);
  let updatedUsersData=(e)=>{
    e.preventDefault();
    axios.put(`http://localhost:4040/users/${id}`,editUserData)
    .then(()=>navigate("/"))
  }
  return (
    <div className="page-container form-container">
  <h1>Edit Users</h1>
  <form onSubmit={updatedUsersData}>
    <input type="text" placeholder="Enter name" name="name" value={editUserData.name} onChange={values}/><br />
    <input type="text" placeholder="Enter username" name="username" value={editUserData.username} onChange={values}/><br />
    <button>Edit User</button>
  </form>
</div>
  )
}

export default EditUsers

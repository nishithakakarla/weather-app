import axios from 'axios';
import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const AddUsers = () => {
    let [values,setValues]=useState({name:"",username:"",email:""});
    let navigate=useNavigate();
    let updateValues=(e)=>{
        setValues({...values,[e.target.name]:e.target.value})//spread operator (...values)----used to assign key value pairs accordingly
    }
    console.log(values);
    function sendUserData(e){
        e.preventDefault(); // used to prevent the default behaviour---here it prevents form to reload when clicked and bring back to add user table
        axios.post("http://localhost:4040/users",values)
        .then(()=>navigate("/"))
        .then(res=>console.log(res)).catch(err=>console.log(err))
    }
  return (
    <div className="page-container form-container">
      <h1>Welcome to add users</h1>
      <form onSubmit={sendUserData}>
        <input type="text" placeholder='enter name' name='name' value={values.name} onChange={updateValues}/><br />
        <input type="text" placeholder='enter username' name='username' value={values.username} onChange={updateValues}/><br />
        <input type="email" placeholder='enter email address' name='email' value={values.email} onChange={updateValues}/><br />
        <button>AddUser</button>
      </form>
    </div>
  )
}

export default AddUsers

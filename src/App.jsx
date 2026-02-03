import React from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import GetUsers from './pages/GetUsers'
import ErrorPage from './pages/ErrorPage'
import AddUsers from './pages/AddUsers'
import EditUsers from './pages/EditUsers'
import "./App.css"
import Pagination from './Pagination'
import Weather from './Weather'

const App = () => {
  return (
    <div>
      {/* <BrowserRouter>
        <Routes>
          <Route path="/" element={<GetUsers/>}/>
          <Route path="/add" element={<AddUsers/>}/>
          <Route path="*" element={<Navigate to="/pagenotfound"/>}/>
          <Route path="/pagenotfound" element={<ErrorPage/>}/>
          <Route path="/editusers/:id" element={<EditUsers/>}/>
        </Routes>
      </BrowserRouter> */}
      {/* <Pagination/> */}
      <Weather/>
    </div>
  )
}

export default App
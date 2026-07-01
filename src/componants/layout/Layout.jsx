import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../navbar/Navbar'

export default function Layout() {
  return <>
  <h3 className="text-center my-2 text-xl text-blue-600/85">My task</h3>
  
  <Outlet/>
  </>
}

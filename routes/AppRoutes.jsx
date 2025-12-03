import { Route, Routes } from 'react-router-dom'
 
import Home from '../pages/Home'
import Contact from '../pages/Contact'
import Services from '../pages/Services'
import Work from '../pages/Work'


const AppRoutes = () => {
  return (
    <>
    <Routes>
        
        <Route path=""  element ={<Home/>} />
        <Route path="/contact"  element ={<Contact/>} />
        <Route path="/services"  element ={<Services/>} />
        <Route path="/work"  element ={<Work/>} />
    </Routes>
    </>
  )
}

export default AppRoutes
import React from 'react'
import MainLayouts from './components/layouts/MainLayouts'
import { Navigate, Route,Routes, } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Courses from './pages/Courses'
import CourseDetails from './pages/CourseDetails'
import NotFound from './pages/NotFound'

const App = () => {
  return (
   <MainLayouts>
    <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/courses' element={<Courses/>}/>
        <Route path='/courses/{id}' element={<CourseDetails/>}/>
        <Route path="*" element={<Navigate to={"/NotFound404"} />} />
        <Route path="/NotFound404" element={<NotFound/>}/>
    </Routes>
   </MainLayouts>
  )
}

export default App

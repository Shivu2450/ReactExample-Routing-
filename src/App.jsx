import { Route,Routes, Link } from 'react-router-dom'
import './App.css'
import Home from './components/Home'
import About from './components/About'
import Contact from './components/Contact'

function App() {
  

  return (
    <>
    <nav>
      <Link to='/'>Home</Link>&nbsp;&nbsp;
      <Link to='/about'>About</Link>&nbsp;&nbsp;
      <Link to='/contact'>Contact</Link>&nbsp;&nbsp;
    </nav>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/about' element={<About/>}/>
        <Route path='/contact' element={<Contact/>}/>
      </Routes>
    </>
  )
}

export default App
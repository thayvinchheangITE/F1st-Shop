import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Header from './Header/Header'
import Hero from './Hero/Hero'
import Footer from './Footer/Footer'
import Shop from './Shop/Shop'
import Contact from './Contact/Contact'
import About from './About/About'
import Login from './Login/Login'
import Signup from './Signup/Signup'

function App() {
  return (
    <Router>
      <div className="container">
        <Routes>
          <Route path='/' element = {
            <>
              <Header/>
              <Hero/>
              <Footer/>
            </>
          }/>
          <Route path="/shop" element={<Shop />} />
          <Route path="/about" element={<About />}/>
          <Route path='/contact' element={<Contact/>}/>
          <Route path='/login' element={<Login/>}/>
          <Route path='/signup' element={<Signup/>}/>
        </Routes>

      </div>
    </Router>
  )
}

export default App
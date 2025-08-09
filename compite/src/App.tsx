

import Home from './Components/Pages/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import About from './Components/Pages/Abour'
import Contact from './Components/Pages/Contact'
import Footer from './Components/layout/Footer'
import Navbar from './Components/layout/Navbar'
import SignUpForm from './Components/SignUpForm'
import SignInForm from './Components/SignInForm'
import Dashboard from './Components/dashboard/Dashboard'
import QuickTest from './Components/Pages/QuickTest'
import LogicalReasoning from './Components/Subjects/LogicalReasoning'
function App() {
  return (
    <>
  <BrowserRouter>
    <div className="flex flex-col min-h-screen">
        <Navbar />
       <main className="flex-grow pt-16">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
             <Route path="/signin" element={<SignInForm />} />
        <Route path="/signup" element={<SignUpForm />} />
         <Route path="/dashboard" element={<Dashboard />} />
           <Route path="/quick-test" element={<QuickTest />} />
          <Route path="/Logical_reasoning" element={<LogicalReasoning />} />

          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
    </>
  )
}

export default App

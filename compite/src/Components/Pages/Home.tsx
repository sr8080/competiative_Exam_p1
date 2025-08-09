import React, { useState } from 'react'
import SignInForm from '../SignInForm';
import SignUpForm from '../SignUpForm';



const Herosection = () => {
  const [showSignUp, setShowSignUp] = useState(false);
  const [showSignIn, setShowSignIn] = useState(false);

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden w-full bg-gradient-to-r from-indigo-500 via-sky-500 to-emerald-500">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
              Master Your <br /> Competitive Exam
            </h1>

            <p className="text-xl mb-8 text-white">
              Welcome to the competitive world, where we provide the best coaching for your career.
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={() => setShowSignUp(true)}
                className="px-6 py-3 bg-white text-blue-600 font-semibold rounded shadow hover:bg-blue-100 transition"
              >
                Sign Up
              </button>

              <button
                onClick={() => setShowSignIn(true)}
                className="px-6 py-3 bg-transparent border border-white text-white font-semibold rounded hover:bg-white hover:text-blue-600 transition"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Dimmed Overlay and Sign Up Modal */}
      {showSignUp && (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full relative shadow-xl">
            <button
              onClick={() => setShowSignUp(false)}
              className="absolute top-2 right-2 text-gray-600 text-2xl"
            >
              ×
            </button>
            <SignUpForm />
          </div>
        </div>
      )}

      {/* Dimmed Overlay and Sign In Modal */}
      {showSignIn && (
        <div className="fixed inset-0 bg-black bg-opacity-60 backdrop-blur-sm flex justify-center items-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full relative shadow-xl">
            <button
              onClick={() => setShowSignIn(false)}
              className="absolute top-2 right-2 text-gray-600 text-2xl"
            >
              ×
            </button>
            <SignInForm />
          </div>
        </div>
      )}
    </>
  );
};


const Second=()=>{
 
  return(
<section className= 'relative min-h-screen flex items-center justify-center overflow-hidden  w-fullh-screen bg-violet-600 '>
  <div>
    <h1 className='text-4xl text-center font-bold'>
     Choose Your Subject 
    </h1>
    <div className='flex flex-col'>
      <div>hi</div>
    </div>
    
  </div>

</section>
  )
}
const Home = () => {
  return (
    <div>
       

       <Herosection/>
       <Second/>

    </div>
  )
}

export default Home
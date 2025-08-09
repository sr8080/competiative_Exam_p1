import React from 'react'

const HeroSection = () => {
  return (
  <section>
          <h1 className="text-3xl font-bold mb-6">Welcome, Student!</h1>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-xl font-semibold mb-2">Performance</h2>
              <p>View your scores and progress.</p>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-xl font-semibold mb-2">Assignments</h2>
              <p>Pending and completed tasks.</p>
            </div>
            <div className="bg-white p-6 rounded shadow">
              <h2 className="text-xl font-semibold mb-2">Upcoming Exams</h2>
              <p>Stay prepared and track dates.</p>
            </div>
             <div className="bg-white p-6 rounded shadow">
              <h2 className="text-xl font-semibold mb-2">Upcoming Exams</h2>
              <p>Stay prepared and track dates.</p>
            </div>
          </div>
        </section>

  )
}

export default HeroSection
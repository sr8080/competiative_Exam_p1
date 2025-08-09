

import Sidebar from "../Sidebar";
import HeroSection from "./HeroSection";


const SecondSection=()=>{
  return(
    <section>
      <h1 className="text-4xl font-bold m-3">Qick Test </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded shadow">
         <a href="/quick-test"> <h1 className="text-xl mb-2">Take a Test </h1></a>
        </div>
        <div className=" bg-white p-6 rounded shadow">
          <h1 className="text-xl mb-2">Scores</h1>
        </div>
      </div>

    </section>
  )
}





const Dashboard = () => {
  return (
  
     
      <div className="flex min-h-screen">
      {/* Sidebar on the left */}
      <Sidebar />

      {/* Main content area */}
      <main className="flex-1 bg-gray-50 pt-16 p-4">
        <HeroSection />
        <SecondSection/>
      </main>
    </div>
     
  );
};


export default Dashboard;

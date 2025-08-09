import React from 'react'
import Sidebar from '../Sidebar'
import Card from '../layout/Card';



const Tests=()=>{
    return(
        <section>
  
            <h1 className='text-4xl font-bold text-red'>Take A Test </h1>
            <div className='grid grid-cols-1 md:grid-cols-3 gap-4'>
                <div className='p-4 shadow rounded-3xl'> 
                  <h1 className='text-2xl'>Logical Reasoning</h1>
                  
                 <button className= 'mt-2 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600'>
                  Test
                 </button>
                  </div>
                
                
                
              

                <div className='p-4 shadow rounded-3xl'><h1>jhfjrh</h1></div>
                <div className='shadow rounded-3xl'><h1>jhfjrh</h1></div>
            </div>
       
        </section>
    ) 
}

const Ak=()=> {
  const handleClick = (index: number) => {
    alert(`Card ${index + 1} button clicked`);
  };

  const cardsData = [
    {
      title: "Logical Reasoning ",
      content: "Take a test .",
      buttonText: "Start",
       link: '/Logical_reasoning'
    },
    {
      title: "Quantitative Aptitude",
      content: "Take a test",
      buttonText: "start",
        link: '/Quantitative_aptitude'
    },
      {
      title: "General Knowledge",
      content: "Take a Test",
      buttonText: "Start  Now",
        link: '/GK'
    },
    
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4">
      {cardsData.map((card, index) => (
        <Card
          key={index}
          title={card.title}
          content={card.content}
          buttonText={card.buttonText}
          link={card.link}
        />
      ))}
    </div>
  );
};
const QuickTest = () => {
  return (
    <div className="flex min-h-screen">
      {/* Sidebar on the left */}
      <Sidebar />

      {/* Main content area */}
      <main className="flex-1 bg-gray-50 pt-16 p-4">
        <Tests />
        <Ak></Ak>
        

      </main>
    </div>
  )
}

export default QuickTest
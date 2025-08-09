import React from 'react'
import { useNavigate } from 'react-router-dom';


type CardProps ={
    title:string;
    content:string;
    buttonText:string;
   link: string;

}
const Card = ({ title, content, buttonText, link }: CardProps) => {
   const navigate = useNavigate();

  const handleClick = () => {
    navigate(link);
  };
  return (
   <div className="bg-white shadow-md rounded-lg p-4">
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <p className="text-gray-600 mb-4">{content}</p>
       <button
        onClick={handleClick}
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition"
      >
        {buttonText}
      </button>
    </div> 
  )
}

export default Card
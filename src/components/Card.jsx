import React from "react";
import { useNavigate } from "react-router-dom";
import { IoMdArrowRoundForward } from "react-icons/io";

function Card({ title, description, link }) {
  const navigate = useNavigate();
  
  return (
    <div>
      <h2 className="text-2xl font-semibold text-blue-400">{title}</h2>
      <p className="mt-2 text-gray-300">{description}</p>
      <a onClick={() => navigate(link)}><IoMdArrowRoundForward /></a>
    </div>
  );
}

export default Card;

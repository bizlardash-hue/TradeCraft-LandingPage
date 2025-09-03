import React from "react";
import round from "../assets/Lastbox/round.png";
import facebook from "../assets/Lastbox/facebook.png";
import linkedin from "../assets/Lastbox/linkedin.png";

const Last = () => {
  const categories = [
    "Competency Development", "Entrepreneurship", "Life Culture", "Gastronomy",
    "Sustainability", "Leadership", "Marketing", "Finance", "Health", "History", "Music"
  ];

  const instructors = [
    "Ergin Atman", "Prof. Methew Swith", "Prof. Cshew", "Argun Mehta",
    "Asaf Savas", "Mario", "Azgur Ali", "Ounce Methab", "Egin"
  ];

  return (
    <footer className="bg-slate-900 px-6 md:px-12 lg:px-20 py-16">
      {/* Logo Section */}
      <div className="flex items-center gap-3 mb-16">
        <img 
          src={round} 
          alt="TradeCraft Logo" 
          className="w-10 h-10 object-contain"
        />
        <h1 className="font-poppins font-bold text-2xl text-indigo-400">
          TradeCraft
        </h1>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12 mb-16">
        {/* Categories */}
        <div>
          <h2 className="font-bold text-xl text-indigo-400 mb-6">CATEGORIES</h2>
          <ul className="space-y-3">
            {categories.map((category, index) => (
              <li 
                key={index}
                className="text-slate-400 hover:text-indigo-400 transition-colors 
                         duration-200 cursor-pointer text-sm"
              >
                {category}
              </li>
            ))}
          </ul>
        </div>

        {/* First Instructors Column */}
        <div>
          <h2 className="font-bold text-xl text-indigo-400 mb-6">INSTRUCTORS</h2>
          <ul className="space-y-3">
            {instructors.map((instructor, index) => (
              <li 
                key={index}
                className="text-slate-400 hover:text-indigo-400 transition-colors 
                         duration-200 cursor-pointer text-sm"
              >
                {instructor}
              </li>
            ))}
          </ul>
        </div>

        {/* Second Instructors Column */}
        <div>
          <h2 className="font-bold text-xl text-indigo-400 mb-6">INSTRUCTORS</h2>
          <ul className="space-y-3">
            {instructors.map((instructor, index) => (
              <li 
                key={index}
                className="text-slate-400 hover:text-indigo-400 transition-colors 
                         duration-200 cursor-pointer text-sm"
              >
                {instructor}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row 
                    justify-between items-center gap-4">
        <p className="text-slate-500 text-sm">
          © 2025 TradeCraft. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <a href="#" className="text-slate-400 hover:text-indigo-400 
                                transform hover:scale-110 transition-all duration-200">
            <img src={facebook} alt="Facebook" className="w-6 h-6 opacity-75 hover:opacity-100" />
          </a>
          <a href="#" className="text-slate-400 hover:text-indigo-400 
                                transform hover:scale-110 transition-all duration-200">
            <img src={linkedin} alt="LinkedIn" className="w-6 h-6 opacity-75 hover:opacity-100" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Last;
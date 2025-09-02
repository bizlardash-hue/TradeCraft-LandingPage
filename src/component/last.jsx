import React from "react";
import round from "../assets/Lastbox/round.png";
import facebook from "../assets/lastbox/facebook.png";
import linkedin from "../assets/lastbox/linkedin.png";

const Last = () => {
  return (
    <div className="bg-zinc-900">
      {/* Logo + Title */}
      <div className="flex flex-row p-12 pl-20 gap-2 items-center">
        <img src={round} alt="TradeCraft Logo" />
        <div className="font-poppins font-bold text-2xl text-white">TradeCraft</div>
      </div>

      {/* Categories & Instructors */}
      <div className="text-white pb-3 pl-20">
        <div className="grid grid-cols-3 gap-4 font-bold text-2xl pb-3">
          <div>CATEGORIES</div>
          <div>INSTRUCTORS</div>
          <div>INSTRUCTORS</div>
        </div>

        <div className="grid grid-cols-3 gap-2 text-sm">
          <ul>
            <li>Competency Development</li>
            <li>Entrepreneurship</li>
            <li>Life Culture</li>
            <li>Gastronomy</li>
            <li>Sustainability</li>
            <li>Leadership</li>
            <li>Marketing</li>
            <li>Finance</li>
            <li>Health</li>
            <li>History</li>
            <li>Music</li>
          </ul>

          <ul>
            <li>Ergin Atman</li>
            <li>Prof. Methew Swith</li>
            <li>Prof. Cshew</li>
            <li>Argun Mehta</li>
            <li>Asaf Savas</li>
            <li>Mario</li>
            <li>Azgur Ali</li>
            <li>Ounce Methab</li>
            <li>Egin</li>
            <li>Ounce Methab</li>
            <li>Azgur Ali</li>
          </ul>

          <ul>
            <li>Ergin Atman</li>
            <li>Prof. Methew Swith</li>
            <li>Prof. Cshew</li>
            <li>Argun Mehta</li>
            <li>Asaf Savas</li>
            <li>Mario</li>
            <li>Azgur Ali</li>
            <li>Ounce Methab</li>
            <li>Egin</li>
            <li>Ounce Methab</li>
            <li>Azgur Ali</li>
          </ul>
        </div>
      </div>
      {/* Footer */   }
      <div>
        <div className="flex flex-end justify-end gap-3 p-5 pr-25 pt=2">
          <img src={facebook} alt="" />
          <img src={linkedin} alt="" />
        </div>
      </div>
    </div>
  );
};

export default Last;

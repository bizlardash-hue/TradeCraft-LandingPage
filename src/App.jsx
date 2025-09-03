import React from 'react';
import Navbar from './component/navbar.jsx';
import FirstBody from './component/firstbody.jsx';
import SecondBody from './component/secondbody.jsx';
import ThirdBody from './component/thirdbody.jsx';
import FourthBody from './component/fourthbody.jsx';
import FifthBody from './component/fifthbody.jsx';
import SisthBody from './component/sisthbody.jsx';
import Last from './component/last.jsx';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1e88e5]/5 via-white to-white">
      <Navbar />
      <FirstBody />
      <SecondBody />
      <ThirdBody />
      <FourthBody />
      <FifthBody />
      <SisthBody />
      <Last />
    </div>
  );
}
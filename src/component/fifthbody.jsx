import React from 'react'
import pic from '../assets/fifthbox/pic.png'

const FifthBody = () => {
  return (
    <div className="relative bg-gradient-to-b from-slate-50 via-indigo-50/30 to-white min-h-[600px]">
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="container mx-auto px-4 py-16">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          {/* Left side - Image */}
          <div className="lg:w-1/2 relative w-[80%] mx-auto">
            <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-400/20 via-indigo-600/20 to-transparent rounded-3xl blur-lg"></div>
            <img 
              src={pic} 
              alt="Team learning illustration" 
              className="relative rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 
                       transform hover:scale-[1.02] w-full max-w-lg object-cover
                       border border-slate-200" 
            />
          </div>

          {/* Right side - Content */}
          <div className="lg:w-1/2 space-y-6 text-center lg:text-left">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-5xl font-bold font-poppins text-slate-900 leading-tight">
                Let your team learn from
                <span className="block bg-gradient-to-r from-indigo-600 to-indigo-400 bg-clip-text text-transparent">
                  the best names
                </span>
              </h1>
              <p className="text-slate-700 text-lg max-w-xl mx-auto lg:mx-0">
                Empower your team with expert-led training and unlock their full potential.
              </p>
            </div>

            <div className="pt-6">
              <button className="group relative px-8 py-3 bg-indigo-600 text-white rounded-xl
                               hover:bg-indigo-700 transition-all duration-300 
                               transform hover:scale-105 shadow-lg hover:shadow-xl
                               hover:shadow-indigo-600/20">
                <span className="relative z-10 flex items-center justify-center font-semibold">
                  Let Us Contact You
                  <svg 
                    className="ml-2 w-5 h-5 transform group-hover:translate-x-1 transition-transform" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M13 7l5 5m0 0l-5 5m5-5H6"
                    />
                  </svg>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default FifthBody
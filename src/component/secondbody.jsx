import React from 'react'
import Ellipse from '../assets/ellipse1.png'
import Ellipse2 from '../assets/ellipse2.png'

const SecondBody = () => {
    const skills = [
        'Professional Skills',
        'Musician',
        'Become a Professional Tutor',
        'Become a Great Musician',
        'Creative Arts',
        'Become a Chef',
        'Design Skills',
        'Digital Marketing',
        'Others'
    ];
 
    return (
        <div className='min-h-fit w-full relative flex items-center justify-center 
                        bg-gradient-to-b from-slate-50 via-indigo-50/50 to-transparent py-12'>
            {/* Background decorations */}
            <div className='absolute inset-0 bg-grid-pattern opacity-5'></div>
            <img className='absolute top-0 left-0 opacity-20' src={Ellipse2} alt="" />
            
            <div className='flex flex-col items-center justify-center w-full max-w-6xl 
                           mx-auto px-8 sm:px-14 relative z-10 py-8'>
                <p className='text-slate-900 font-bold font-poppins text-3xl sm:text-4xl 
                             mb-4 text-center leading-tight'>
                    Start your journey <span className="text-indigo-600">today.</span>
                </p>
                <button className='bg-indigo-600 text-white rounded-2xl px-8 py-3 
                                 hover:bg-indigo-700 transition-all duration-300 
                                 shadow-lg hover:shadow-xl hover:shadow-indigo-600/20 
                                 transform hover:scale-105 mb-8'>
                    Explore Classes
                </button>

                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 
                              w-full max-w-4xl'>
                    {skills.map((skill, index) => (
                        <div 
                            key={index}
                            className='w-full h-12 flex items-center justify-center rounded-xl 
                                     border border-slate-200 bg-white/90 backdrop-blur-sm
                                     text-center text-sm font-medium text-slate-700
                                     cursor-pointer hover:bg-indigo-600 hover:text-white 
                                     hover:border-transparent
                                     shadow-sm hover:shadow-lg hover:shadow-indigo-600/10
                                     transform transition-all duration-300 hover:scale-105 
                                     hover:-translate-y-1'
                        >
                            {skill}
                        </div>
                    ))}
                </div>
            </div>

            <img className='absolute right-0 bottom-0 opacity-20' src={Ellipse} alt="" />
        </div>
    )
}

export default SecondBody
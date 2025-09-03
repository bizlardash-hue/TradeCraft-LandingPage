import React from 'react'
import home from '../assets/thirdbox/home.png'
import star from '../assets/thirdbox/star.png'
import pen from '../assets/thirdbox/pen.png'
import dhand from '../assets/thirdbox/dhand.png'
import writting from '../assets/thirdbox/writting.png'
import gallery from '../assets/thirdbox/gallery.png'
import music from '../assets/thirdbox/music.png'
import vector from '../assets/thirdbox/vector.png'
import per1 from '../assets/thirdbox/pic1.png'
import per2 from '../assets/thirdbox/pic2.png'
import right from '../assets/thirdbox/right.png'
import front from '../assets/thirdbox/front.png'
import round from '../assets/thirdbox/round.png'

const ThirdBody = () => {
    const categories = [
        { icon: star, name: 'Trending' },
        { icon: pen, name: 'Design & Style' },
        { icon: dhand, name: 'Business' },
        { icon: writting, name: 'Writing' },
        { icon: gallery, name: 'Art & Entertainment' },
        { icon: home, name: 'Home & Lifestyle' },
        { icon: music, name: 'Music' },
        { icon: vector, name: 'Food' }
    ];

    const profiles = [
        { img: per1, name: "Daniel H. Pink", role: "American writer", duration: "2 hour 58 minutes" },
        { img: per2, name: "Chris Anderson", role: "American economist", duration: "1 hour 30 minutes" },
        { img: per1, name: "Malcolm Gladwell", role: "American writer", duration: "2 hour 15 minutes" }
    ];

   

    return (
        <div className='relative w-full min-h-screen bg-gradient-to-b from-slate-50 via-indigo-50/30 to-white'>
            {/* Background layers */}
            <div className='absolute inset-0 bg-gradient-to-tr from-indigo-50 via-transparent to-slate-50/50'></div>
            <div className='absolute inset-0 bg-grid-pattern opacity-5'></div>
            
            {/* Content container */}
            <div className='relative z-10 w-full min-h-screen'>
                <div className='container mx-auto px-4 backdrop-blur-sm'>
                    {/* Header Section */}
                    <div className='text-center py-12'>
                        <h2 className='text-slate-900 font-bold font-Lato text-5xl mb-2'>
                            Here are some sources of
                            <span className='text-indigo-600'> inspirations</span>
                        </h2>
                        <p className='text-slate-700 font-bold font-Lato text-4xl'>
                            to help uplift your spirits
                        </p>
                    </div>

                    {/* Categories Grid */}
                    <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-w-6xl mx-auto mb-12'>
                        {categories.map((category, index) => (
                            <div 
                                key={index}
                                className='flex items-center justify-center gap-2 px-4 py-3 
                                         rounded-xl border border-slate-200 bg-white
                                         hover:bg-indigo-600 hover:text-white hover:border-transparent
                                         transition-all duration-300 cursor-pointer group
                                         shadow-sm hover:shadow-lg hover:shadow-indigo-600/10'
                            >
                                <img 
                                    src={category.icon} 
                                    alt={category.name}
                                    className='w-6 h-6 transition-transform group-hover:scale-110'
                                />
                                <span className='text-sm font-medium text-slate-700 group-hover:text-white whitespace-nowrap'>
                                    {category.name}
                                </span>
                            </div>
                        ))}
                    </div>

                    {/* Profile Cards Section */}
                    <div className='flex items-center justify-center gap-8 mb-12'>
                        <button className='p-4 hover:scale-110 transition-transform duration-300 
                                         bg-white rounded-full shadow-md hover:shadow-lg
                                         hover:bg-indigo-50 border border-slate-200'>
                            <img src={right} alt="Previous" className='w-8 h-8' />
                        </button>

                        <div className='grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl'>
                            {profiles.map((profile, index) => (
                                <div key={index} 
                                     className='bg-white rounded-xl border border-slate-200 
                                              shadow-lg hover:shadow-xl hover:shadow-indigo-600/10 
                                              transition-all duration-300
                                              overflow-hidden hover:transform hover:scale-105'
                                >
                                    <img 
                                        src={profile.img} 
                                        alt={profile.name} 
                                        className='w-full h-48 object-cover'
                                    />
                                    <div className='p-4'>
                                        <h3 className='text-slate-900 font-bold font-poppins text-xl mb-1'>
                                            {profile.name}
                                        </h3>
                                        <p className='text-indigo-600 font-poppins mb-1'>
                                            {profile.role}
                                        </p>
                                        <p className='text-slate-500 font-poppins'>
                                            {profile.duration}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className='p-4 hover:scale-110 transition-transform duration-300 
                                         bg-white rounded-full shadow-md hover:shadow-lg
                                         hover:bg-indigo-50 border border-slate-200'>
                            <img src={front} alt="Next" className='w-8 h-8' />
                        </button>
                    </div>

                    {/* Navigation Dots */}
                    <div className='flex justify-center gap-2 pb-8'>
                        {[...Array(5)].map((_, i) => (
                            <div 
                                key={i}
                                className={`cursor-pointer transition-all duration-300 rounded-full
                                          ${i === 2 ? 'w-2.5 h-2.5 bg-indigo-600' : 'w-1.5 h-1.5 bg-slate-300'}
                                          hover:bg-indigo-400`}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ThirdBody;
import React from 'react'
import stars from '../assets/sisthbox/stars.png'
import round from '../assets/sisthbox/round.png'

const SisthBody = () => {
    return (
        <div className='relative bg-slate-50 min-h-fit w-full py-16'>
            {/* Background gradient overlay */}
            <div className='absolute inset-0 bg-gradient-to-b from-indigo-50/50 to-transparent'></div>
            
            <div className='relative z-10 container mx-auto px-4'>
                <h1 className='text-4xl font-bold font-poppins text-slate-900 text-center mb-12'>
                    Happy Customer Reviews
                    <div className='w-24 h-1 bg-gradient-to-r from-indigo-600 to-indigo-400 mx-auto mt-4'></div>
                </h1>

                <div className='grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto'>
                    {/* Review Card 1 */}
                    <div className='bg-white rounded-2xl border border-slate-200 p-6 
                                  shadow-lg hover:shadow-xl hover:shadow-indigo-600/10
                                  transition-all duration-300 hover:scale-[1.02]'>
                        <div>
                            <img className='h-6 mb-4' src={stars} alt="5 star rating" />
                        </div>
                        <p className='text-slate-700 text-lg mb-6 leading-relaxed'>
                            Quality products and 5 star service, the service is done with joy, and the way we are treated are the best things we can have in our trade. I really liked the service and the differentiated value.
                        </p>
                        <div className='flex justify-between items-center'>
                            <p className='font-poppins font-semibold text-indigo-600'>Sonia</p>
                            <img className='w-10 h-10 rounded-full border-2 border-indigo-400' src={round} alt="Sonia's profile" />
                        </div>
                    </div>

                    {/* Review Card 2 */}
                    <div className='bg-white rounded-2xl border border-slate-200 p-6 
                                  shadow-lg hover:shadow-xl hover:shadow-indigo-600/10
                                  transition-all duration-300 hover:scale-[1.02]'>
                        <div>
                            <img className='h-6 mb-4' src={stars} alt="5 star rating" />
                        </div>
                        <p className='text-slate-700 text-lg mb-6 leading-relaxed'>
                            Quality products and 5 star service, the service is done with joy, and the way we are treated are the best things we can have in our trade. I really liked the service and the differentiated value.
                        </p>
                        <div className='flex justify-between items-center'>
                            <p className='font-poppins font-semibold text-indigo-600'>Sonia</p>
                            <img className='w-10 h-10 rounded-full border-2 border-indigo-400' src={round} alt="Sonia's profile" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default SisthBody
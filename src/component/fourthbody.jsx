import React from 'react'
import presentation2 from '../assets/fouthbox/presentation2.png'
import qa from '../assets/fouthbox/qa.png'

const FourthBody = () => {
  const features = [
    {
      icon: presentation2,
      title: "New Training Every Month in Different Fields",
      description: "Opportunity to add new trainings uploaded every month to your account at no additional cost!",
      alt: "Presentation illustration"
    },
    {
      icon: qa,
      title: "Live Q&A with All Trainers",
      description: "You can ask your questions by participating in the live question and answer activities.",
      alt: "Q&A illustration"
    },
    {
      icon: presentation2,
      title: "+70 Training",
      description: "More than 60 trainings prepared by the \"best\" in their field!",
      alt: "Training illustration"
    }
  ];

  return (
    <div className='relative w-full bg-gradient-to-b from-slate-50 via-indigo-50/30 to-transparent py-16'>
      <div className='max-w-7xl mx-auto px-4 sm:px-6 lg:px-8'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'>
          {features.map((feature, index) => (
            <div 
              key={index}
              className='group relative bg-white rounded-2xl border border-slate-200 p-6
                         hover:border-indigo-400 transition-all duration-300
                         shadow-sm hover:shadow-lg hover:shadow-indigo-600/10
                         transform hover:-translate-y-1'
            >
              <div className='flex items-start space-x-4'>
                <div className='flex-shrink-0'>
                  <img 
                    src={feature.icon} 
                    alt={feature.alt}
                    className='w-16 h-16 object-contain 
                             group-hover:scale-110 transition-transform duration-300' 
                  />
                </div>
                <div className='flex-1'>
                  <h3 className='text-xl font-bold font-poppins text-slate-900 mb-2
                               group-hover:text-indigo-600 transition-colors duration-300'>
                    {feature.title}
                  </h3>
                  <p className='text-slate-700 font-poppins leading-relaxed'>
                    {feature.description}
                  </p>
                </div>
              </div>
              
              {/* Decorative gradient overlay */}
              <div className='absolute inset-0 bg-gradient-to-tr from-indigo-600/5 
                            via-transparent to-indigo-400/5 opacity-0 
                            group-hover:opacity-100 transition-opacity duration-300 
                            rounded-2xl pointer-events-none' />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FourthBody
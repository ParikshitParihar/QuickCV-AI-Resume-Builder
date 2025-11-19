import React from 'react'

const Footer = () => {
    return (
        // <footer className="w-full bg-linear-to-b from-[#E6D8FF] via-[#DCEBFF] to-[#FFFFFF] text-gray-800 mt-28">
        <footer className="w-full bg-linear-to-b from-[#F2EDFF] via-[#E8F0FF] to-white text-gray-800 mt-28">


            <div className="max-w-7xl mx-auto px-6 py-16 flex flex-col items-center">
                <div className="flex items-center space-x-3 mb-6">
                   <img src="/logo2.png" alt="logo" className='h-11 w-auto' />
                </div>
                <p className="text-center max-w-xl text-sm font-normal leading-relaxed">
                    Making every customer feel valued, no matter the size of audience.
                </p>
            </div>
            <div className="border-t border-slate-200">
                <div className="max-w-7xl mx-auto px-6 py-6 text-center text-sm font-normal">
                     ©2025. All rights reserved.
                </div>
            </div>
        </footer>
    )
}

export default Footer
import React from 'react'
import ProductCarousel from './ProductCarousel'
import Headings from '../Components/Headings'

const ShowCase = () => {
    return (
        <div className='showcase-bg max-w-6xl mx-auto w-full flex flex-col gap-10 py-15'>
            <Headings
                heading='Packaging That Captures'
                subhead='Attention'
                subtext='Clean design, bold structure, and strong visual impact that helps your brand stand out from every angle.'
            />
            {/* <div className="flex flex-col items-center text-center gap-3">
                <h2 className='text-5xl font-bold leading-16 max-w-130'>Packaging That Captures 
                    <span className='bgbg-primary-text text-white px-3 rounded-bl-none rounded-full'>
                        Attention
                    </span>
                </h2>
                <p className='font-medium text-[#334155] max-w-130'>
                    Clean design, bold structure, and strong visual impact that helps your brand stand out from every angle.
                </p>
            </div> */}
            <ProductCarousel />
        </div>
    )
}

export default ShowCase

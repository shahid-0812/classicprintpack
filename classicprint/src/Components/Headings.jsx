import React from 'react'

const Headings = ({ heading, subhead, subtext, center = 'items-center', text = 'text-center' }) => {
    return (

        <div className={`flex flex-col ${center} ${text} gap-3 max-sm:px-5`}>
            <h2 className='text-5xl font-bold leading-16 max-w-130 max-sm:text-3xl max-sm:leading-11'>{heading}
                <span className='bg-blue-800 text-white px-3 rounded-bl-none rounded-full'>
                    {subhead}
                </span>
            </h2>
            <p className='font-medium text-[#334155] max-w-130'>
                {subtext}
            </p>
        </div>

    )
}

export default Headings

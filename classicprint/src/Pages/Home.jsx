import React from 'react'
import Herosection from '../HomeComponents/Herosection'
import Services from '../HomeComponents/Services'
import WhyChooseUs from '../HomeComponents/WhyChooseUs'
import OurProcess from '../HomeComponents/OurProcess'
import CTAContact from '../HomeComponents/CTAContact'

const Home = () => {
    return (
        <>
            <Herosection />
            <Services />
            <WhyChooseUs />
            <OurProcess />
            <CTAContact />
        </>
    )
}

export default Home

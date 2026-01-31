import React from 'react'
import assets from '../assets/assets'
import Title from './Title'
import ServiceCard from './ServiceCard'
import { motion } from 'motion/react'


const Services = () => {
    const servicesData = [
        {
            title: 'Web Development',
            description: 'We help to develop and design modern, responsive websites build for performance, speed and conversions' ,
            icon: '/web_development.png',

        },
        {
            title: 'System Development',
            description: ' We help to custom business systems, dashboards, and automation tools that streamline operations and scale with your business.' , 
            icon: '/system_development.png',
        },
        {
            title: 'Mobile App Development',
            description: 'We help create high-quality mobile and web apps for startups and businesses.' , 
            icon: '/mobile_development.png',
        },
        {
            title: 'Digital Marketing',
            description: 'SEO, paid advertising, and growth strategies designed to increase visibility, traffic, and conversions.' , 
            icon: '/digital_marketing.png',
        },
    ]

  return (
    <motion.div
    initial="hidden"
    whileInView="visible"
    transition={{staggerChildren: 0.2}}
    viewport={{ once: true }}
    id='services' className='relative flex flex-col items-center gap-7 px-5
    sm:px-12 lg:px-24 xl:px-40 pt-10 sm:pt-24 lg:pt-32 text-gray-700 dark:text-white overflow-hidden'>
        <img src={assets.bgImage2} alt="" className='absolute -top-110 -left-70
        z-[-1] dark:hidden'/>
    <Title title={'How can we help?'} desc='From startegy to execution
    , we craft digital solutions that move your business forward.'/>

    <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>
        {servicesData.map((service,index )=>(
            <ServiceCard key={index} service={service} index={index}/>
        ))}
    </div>

    </motion.div>
  )
}

export default Services

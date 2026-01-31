import React from 'react'
import assets from '../assets/assets'
import { Link } from 'react-scroll'
import { motion } from 'motion/react'


const Footer = ({theme}) => {
  return (
    <motion.div
     initial={{ opacity: 0, y:50 }}
    whileInView={{ opacity: 1, y:0 }}
    transition={{ duration: 0.8 }}
    viewport={{ once: true }}
    className='bg-slate-50 dark:bg-gray-900 pt-5 sm:pt-10 mt-10 sm:mt-40 px-4
    sm:px-10 lg:px-24 xl:px-40'>
      <div  className='flex justify-between lg:items-center max-lg:flex-col gap-10'>
        <motion.div
        initial={{ opacity: 0, x: -30 }}
        whileInView={{ opacity: 1, x:0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        viewport={{ once: true }}
         className='space-y-4 text-sm text-gray-700 dark:text-gray-400'>
            <img src="/biggest_logo.png" className='mb-0.5 sm:mb-0 lg:mb-0.5 w-32 sm:w-40' alt="" />
            <p className='max-w-md '>We help startups and growing businesses design, build,
and scale high-quality digital products.
</p>
            <ul className='flex gap-8'>
                  <li><Link to="hero" smooth duration={500} className='hover:text-primary cursor-pointer'>Home</Link></li>
                  <li><Link to="services" smooth duration={500} className='hover:text-primary cursor-pointer'>Services</Link></li>
                  <li><Link to="our-work" smooth duration={500} className='hover:text-primary cursor-pointer'>Our Work</Link></li>
                  <li><Link to="contact-us" smooth duration={500} className='hover:text-primary cursor-pointer'>Contact Us</Link></li>

            </ul>
        </motion.div>
        <motion.div
        initial={{ opacity: 0, x: 30 }}
        whileInView={{ opacity: 1, x:0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        viewport={{ once: true }}
        className='text-gray-600 dark:text-gray-400'>
          <h3 className='font-semibold'>subscribe to our newsletter</h3>
          <p className='text-sm mt-2 mb-6'>The latest news,
            articles, and resources, sent to your inbox weekly.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault()
              alert('Subscribed!')
            }}
            className='flex gap-2 text-sm'
          >
            <input
              type="email"
              required
              placeholder='Enter your Email'
              className='w-full p-3 bg-transparent border border-gray-200 outline-0 dark:border-gray-500'
            />
            <button type="submit" className='bg-primary text-white rounded px-6'>
              Subscribe
          </button>
        </form>


        </motion.div>
      </div>
      <hr className='border-gray-300 dark:border-gray-600 my-6' />
      <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.4 }}
      viewport={{ once: true }}
      className='pb-6 text-sm text-gray-500 flex justify-center sm:justify-between gap-4 flex-wrap'>
        <p>Copyright &copy; {new Date(). getFullYear()} kowcreatives.com - All Rights Reserved</p>
        <div className='flex items-center justify-between gap-4'>
          <img src={assets.facebook_icon} alt="" />
          <img src={assets.twitter_icon} alt="" />
          <img src={assets.instagram_icon} alt="" />
          <img src={assets.linkedin_icon} alt="" />
        </div>

      </motion.div>

    </motion.div>
  )
}

export default Footer

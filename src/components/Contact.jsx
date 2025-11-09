import React from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaGithub, FaMapMarkerAlt, FaPhone } from 'react-icons/fa'
import { LiaLinkedin, LiaLinkedinIn } from 'react-icons/lia'
import { FaDribbble, FaPhoneSlash, FaTwitter } from 'react-icons/fa6'

const Contact = () => {
    return (
        <motion.div
            initial={{opacity:0 , y:50}}
            whileInView={{opacity:1, y:0}}
            transition={{duration: 1, ease:'easeOut'}}
            viewport={{once: false, amount:0.2}}
            id='contact'
            className='py-20 bg-dark-200'
            >
                <div className='container mx-auto px-6'>
                    <h2 className='text-3xl font-bold text-center mb-4'>Get In <span className='text-purple'>Touch</span></h2>
                    <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>Have a project in mind or want to collaborate? Let's Talk!</p>

                    <div className='grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-5xl mx-auto'>
                        {/*Contact form */}
                        <div>
                            <form className='space-y-6'>
                                <div>
                                    <label htmlFor="name" className='block text-gray-300 mb-2'>Your Name</label>
                                    <input 
                                    className='w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none'
                                    type="text" />
                                </div>

                                <div>
                                    <label htmlFor="email" className='block text-gray-300 mb-2'>Your Email</label>
                                    <input 
                                    className='w-full bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none'
                                    type="email" />
                                </div>

                                <div>
                                    <label htmlFor="message" className='block text-gray-300 mb-2'>Your Message</label>
                                    <textarea 
                                    className='w-full h-40 bg-dark-300 border border-dark-400 rounded-lg px-4 py-3 outline-none'
                                    type="text" />
                                </div>

                                <button type='submit' className='w-full px-6 py-3 bg-purple rounded-lg font-medium hover:bg-purple-700 transition duration-300 cursor-pointer'>
                                    Send Massage
                                </button>   
                            </form>
                        </div>

                        {/*Information */}
                        <div className='space-y-8'>
                            <div className='flex items-start'>
                                <div className='text-purple text-2xl mr-4'>
                                    <FaMapMarkerAlt/>
                                </div>

                                <div>
                                    <h3 className='text-lg font-semibold mb-2'>Location</h3>
                                    <p className='text-gray-400'>Hemayetpur,Dhaka</p>
                                </div>
                            </div>

                            <div className='flex items-start'>
                                <div className='text-purple text-2xl mr-4'>
                                    <FaEnvelope/>
                                </div>

                                <div>
                                    <h3 className='text-lg font-semibold mb-2'>Email</h3>
                                    <p className='text-gray-400'>rabbani600978@gmail.com</p>
                                </div>
                            </div>

                            <div className='flex items-start'>
                                <div className='text-purple text-2xl mr-4'>
                                    <FaPhone/>
                                </div>

                                <div>
                                    <h3 className='text-lg font-semibold mb-2'>For Call</h3>
                                    <p className='text-gray-400'>+88 01843965120</p>
                                    <p className='text-gray-400'>+88 01831273436</p>
                                </div>
                            </div>

                            <div className='pt-4'>
                                <h3 className='text-lg font-semibold mb-4'>Follow Me</h3>
                                <div className='flex space-x-4'>
                                    <a target='_blank' href="https://github.com/Rabbani978" className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-purple hover:bg-purple hover:text-white transition duration-300'>
                                        <FaGithub/>
                                    </a>

                                    <a target='_blank' href="https://www.linkedin.com/in/md-golam-rabbani-5b1303263" className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-sky-500 hover:bg-sky-400 hover:text-white transition duration-300'>
                                        <LiaLinkedinIn/>
                                    </a>

                                    <a target='_blank' href="https://x.com/Rabbani700978" className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-blue-600 hover:bg-blue-400 hover:text-white transition duration-300'>
                                        <FaTwitter/>
                                    </a>

                                    <a target='_blank' href="https://mail.google.com/mail/?view=cm&fs=1&to=rabbani600978@gmail.com&su=Hello%20From%20Site&body=Hi%20there%2C%0AThis%20is%20a%20test." className='w-12 h-12 rounded-full bg-dark-300 flex items-center justify-center text-red-600 hover:bg-red-500 hover:text-white transition duration-300'>
                                        <FaEnvelope/>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
        </motion.div>
    )
    }

export default Contact

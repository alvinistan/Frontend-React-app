import React from 'react'
import { teamMembers } from '../assets/teamData'
import { FaLinkedinIn, FaTiktok,FaTwitter   } from "react-icons/fa";



const TeamSection = () => {
  return (
    
        <div className='flex flex-col items-center text-center mt-24'>
            <h3 className='text-lg font-medium text-blue-600 mb-2'>Contact Us</h3>
            <h1 className='text-3xl md:text-4xl font-semibold mb-4 text-gray-800'>Meet Our People</h1>
            <p className='w-3/5 mb-14 text-gray-500 text-sm'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text.</p>

            <div className='flex flex-wrap justify-center items-center gap-6'>
                {teamMembers.map((member) => (
                    <div key={member.id} className='group flex flex-col items-center text-sm bg-white py-8 border border-gray-300/60 w-64 rounded-md cursor-pointer hover:border-blue-600 hover:bg-blue-600 transition'>
                        <img src={member.image} alt="" className='w-24 rounded-full' />
                        <h2 className='text-gray-700 group-hover:text-white text-lg font-medium mt-2'>{member.name}</h2>
                        <p className='text-gray-500 group-hover:text-white/80'>{member.role}</p>
                        <p className='text-center text-gray-500/60 group-hover:text-white/60 w-3/4 mt-4'>{member.description}</p>

                        <div className='flex items-center space-x-4 mt-6 text-gray-500 group-hover:text-white '>
                            <a href={member.social.linkedin} target="_blank" rel="noreferrer" aria-label="Twitter"><FaLinkedinIn size={16}/></a>
                            <a href={member.social.tiktok} target="_blank" rel="noreferrer" aria-label="Twitter"> <FaTiktok size={16}/></a>
                            <a href={member.social.twitter} target="_blank" rel="noreferrer" aria-label="Twitter"><FaTwitter size={16}/></a>
                        </div>
                    </div>

                    
                ))}
            </div>
        </div>

        
   
  )
}

export default TeamSection
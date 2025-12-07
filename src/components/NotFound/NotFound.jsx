import React from 'react'
import notfoundimage from '../../assets/Images/error 404.gif'

export default function NotFound() {
  return (
    <div>
    <img src={notfoundimage} alt="error 404" className='w-50' />
    
    </div>
  )
}


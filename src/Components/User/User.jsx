import React from 'react'
import { useParams } from 'react-router-dom'

export const User = () => {
    const {id:userId}= useParams()
    // console.log('params object',params)
    console.log("here is your id:",userId)
  return (
    <>
    <div className='text-center' >User:{userId}</div>
    </>
  )
}

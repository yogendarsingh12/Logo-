import React, { useEffect, useState } from 'react'

export const Github = () => {
    const [userGithubProfile,setUserGithubProfile]=useState({})

    useEffect(()=>{
        fetch('https://api.github.com/users/yogendarsingh12')
        .then((response)=>{
            return response.json()
        })
        .then((data)=>{
            console.log('there is github repodata',data)
            setUserGithubProfile(data)
        })
    },[])
  return (
<>

    <img src={userGithubProfile.avatar_url}  width={"full"} height={'400px'}  alt="" />
    <div className='text-center bg-gray-600 m-4 text-white p-4'>Github UserName:{userGithubProfile.name}</div>

    <div className='text-center bg-gray-600 m-4 text-white p-4'>Github Followers:{userGithubProfile.followers}</div>


</>  )
}

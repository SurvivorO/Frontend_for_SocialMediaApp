import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export const CreatePost = () => {

  const baseUrl = "https://backend-for-socialmediaapp.onrender.com/create-post"
  
  const navigate = useNavigate()
  const sendPost = async (e) => {

    e.preventDefault()

    const formData = new FormData(e.target)

    try {
      const response = await fetch(`${baseUrl}`, {
        method: 'POST',
        body: formData
      })

      if (!response.ok) {
        console.error("Error uplaoding post: ", response.status)
      }
      console.log("Success")
      e.target.reset()
      navigate("/feed")

    }catch(error){
      console.error(error)
    }
    
  }
  return (
    <section className='flex flex-col gap-5 items-center justify-center h-full w-full bg-[#f0f2f5]'>
      <h1 className='text-3xl font-bold'>Create Post</h1>

      <form onSubmit={sendPost} className='flex flex-col gap-5 items-center justify-center bg-white p-5 shadow-xl rounded-2xl shadow-[rgb(0,0,0,0.1)]'>
        <input className='px-2.5 text-xs
                    file:bg-emerald-600 file:px-4 file:py-1 file:rounded-sm file:text-sm file:text-gray-100 file:font-bold
                    hover:file:bg-emerald-900 file:cursor-pointer'
          type='file' name='image' accept='image/*' />
        <input className='border w-full rounded-sm border-gray-300 px-2 py-2'
          type='text' name='caption' placeholder='Enter caption' />
        <button className='bg-emerald-600 px-4 py-2 rounded-md text-gray-100 font-bold text-xs border-emerald-800 hover:bg-emerald-900' type='submit'>Submit</button>
      </form>
            {/* Navigation Link */}
      <div className='flex w-full justify-center'>
        <Link 
          to="/feed" 
          className='text-sm text-emerald-700 font-bold hover:text-emerald-900 transition-colors'
        >
          &larr; Back to Feed
        </Link>
      </div>
    </section>
  )
}

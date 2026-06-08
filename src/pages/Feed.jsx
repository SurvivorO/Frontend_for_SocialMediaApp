import { useState, useEffect } from "react"
import { Link } from "react-router-dom"

export const Feed = () => {

    const [posts, setPosts] = useState([])

    const baseUrl = "https://backend-for-socialmediaapp.onrender.com/feed"
    const getFeed = async () => {
        try {
            const response = await fetch(`${baseUrl}`,{
                method: 'GET'
            })
            if(!response.ok) {
                console.error("Error loading feed: ", response.status)
            }
            const data = await response.json()
            setPosts(data)
        }catch(error){
            console.log(error)
        }
    }

    useEffect(() => {
        getFeed()
    }, [])
  return (
    <section className="flex flex-col items-center p-4 w-md">
        <div className="flex flex-row w-full items-center justify-around">
            <h1 className="text-4xl font-black">FEED</h1>
            
        <Link 
          to="/create-post" 
          className='text-2xl text-emerald-700 font-bold hover:text-emerald-900 transition-colors'
        >
          <button className="text-sm bg-emerald-600 px-4 py-1 justify-center items-center rounded-md text-gray-100 hover:bg-emerald-900 hover:cursor-pointer">Create Post</button>
        </Link>
        </div>
        
        
        {
            posts.length > 0 ? (
                posts.map((post) => (
                    <div key={post._id} className="w-md flex flex-col gap-3 border border-gray-300 p-4 m-4 rounded-2xl shadow-gray-200 shadow-2xl">
                        <img className="rounded-md" src={post.image}/>
                        <p className="text-md text-gray-600 font-bold">{post.caption}</p>
                    </div>
                ))
            ) : (
                <h1>No post available</h1>
            )
        }
    </section>
  )
}
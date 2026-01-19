import React from 'react'
import { useState,useEffect } from 'react'
const Post = () => {
  const [posts,setPost] = useState([])
  useEffect(()=>{
    fetch("http://localhost:3000/post")
    .then((data)=> data.json())
    .then(data => setPost(data))
    .catch((error) => console.log(error))
  },[])
  return (
    <div className='d-flex justify-content-center mt-3'>
      {posts.length>0 ? <div>
        {posts.map((post)=>(
          <div key={post.id}>
            <div className='d-flex justify-content-between align-items-center'>
              <div className='d-flex align-items-center '>
                <img className="dp rounded-circle "src={post.user.profilePic} alt="image" />
                <p className='ms-2'>{post.user.username}</p>
                <button className='follow-btn mb-3 ms-3'>Follow</button>
              </div>
              <div>
                <i className="bi bi-three-dots"></i>
              </div>
            </div>
            <img className='post rounded' src={post.image} alt="post" />
            <div className='post-down d-flex justify-content-between align-items-center'>
              <div className='icon-contain d-flex justify-content-between align-items-center'>
                <div className=' d-flex '> <i className="bj bi-heart fs-5"></i> <p className='contain mt-1'>{post.likes}</p></div>
                <div className=' d-flex '> <i className="bj bi-chat fs-5"></i> <p className='contain mt-1'>{post.commentCount}</p></div>
                <div className=' d-flex '> <i className="bj bi-send fs-5"></i> <p className='contain mt-1'>{post.shareCount}</p></div>
              </div>
              <div>
                <i className="bj bi-bookmark fs-5"></i>
              </div>
            </div>
            <div className='d-flex '>
              <b className='c-name'>{post.user.username}</b>
              <p className='c-name ms-2'>{post.caption}</p>
            </div>

          </div>
        ))}
      </div>:<div>loading</div>}
    </div>
  )
}

export default Post
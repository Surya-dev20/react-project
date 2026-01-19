import React from 'react'

const Default = () => {
  return (
    <div>
        <div className='d-flex flex-column  align-items-center gap-3'>
            <i class="bD bi-send "></i>
            <h4>Your Messages</h4>
            <p className='pt'>Send a message to start a chat.</p>
            <button className='pt-1 bg-primary '>Send message</button>
        </div>
        
    </div>
  )
}

export default Default
import React, { useEffect, useState } from 'react';
import SwitchProfile from './SwitchProfile';
import { useNavigate } from 'react-router-dom';

const Suggestion = () => {
  const [suggest, setSuggest] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:3000/suggesions")
      .then((res) => res.json())
      .then((data) => setSuggest(data))
      .catch((error) => console.log(error));
  }, []);

  return (
    <div>
      <SwitchProfile />

      <div>
        <div className="d-flex justify-content-between">
          <h6><b>Suggested for you</b></h6>
          <button className="follow2-btn mb-3 ms-3 me-2">See more</button>
        </div>

        {suggest.map((item) => (
          <div key={item.id} className="ms-2 me-2">
            <div className="d-flex justify-content-between align-items-center">
              
            
              <div
                className="d-flex align-items-center cursor-pointer"
                onClick={() => navigate(`/profile/${item.username}`)}
              >
                <img
                  className="dp rounded-circle"
                  src={item.profilePic}
                  alt={item.username}
                />
                <p className="ms-2 mt-3">{item.username}</p>
              </div>

             
              <button className="follow1-btn mb-3 ms-3 bg-primary rounded">
                Follow
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Suggestion;

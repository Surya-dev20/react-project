import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const Profile2 = () => {
  const [profileData, setProfileData] = useState([]);
  const { username } = useParams();

  useEffect(() => {
    fetch("http://localhost:3000/Others")
      .then((res) => res.json())
      .then((data) => setProfileData(data))
      .catch((err) => console.log(err));
  }, []);

  const user = profileData.find((item) => item.username === username);

  if (!user) {
    return <div className="text-center mt-5">Loading profile...</div>;
  }

  return (
    <div className="ms-3 mt-3">
      <div className="d-flex align-items-center gap-5 justify-content-center">
        <img
          src={user.profilePic}
          alt="profile"
          className="rounded-circle w-150 mt-3"
        />

        <div className="d-flex flex-column gap-3">
          <div className="d-flex align-items-center gap-3">
            <h5>{user.username}</h5>

            <div className="d-flex align-items-center gap-2">
              <button className="p-btn rounded">Edit profile</button>
              <button className="p-btn rounded">View archive</button>
              <i className="bi bi-gear-wide"></i>
            </div>
          </div>

          <div className="d-flex gap-3">
            <div className="d-flex gap-1">
              <p>{user.postCount}</p>
              <p>posts</p>
            </div>
            <div className="d-flex gap-1">
              <p>{user.followersCount}</p>
              <p>followers</p>
            </div>
            <div className="d-flex gap-1">
              <p>{user.followingCount}</p>
              <p>following</p>
            </div>
          </div>
        </div>
      </div>

      <div>
        <button className="heith rounded-circle">
          <i className="bi bi-plus-lg"></i>
        </button>
        <p>New</p>
      </div>
    </div>
  );
};

export default Profile2;

import { useEffect, useState } from "react";
import profileImage from "/src/assets/profileimg.avif"
const Profile = () => {
  const [user, setUser] = useState({});
  useEffect(() => {
    fetch("http://localhost:3000/Profile")
      .then((data) => data.json())
      .then((data) => setUser(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div className="ms-3 mt-3">
      <div className="d-flex align-items-center gap-5 justify-content-center">
        <img src={user.profilePic} alt="" className=" rounded-circle w-150 mt-3"/>
        <div className="d-flex flex-column gap-3">
          <div className="d-flex align-items-center gap-3">
            <h5>{user.username}</h5>
            <div className="d-flex  align-items-center gap-2">
                   <button className="p-btn rounded">Edit profile</button>
            <button className="p-btn rounded">View archive</button>
            <i class="bi bi-gear-wide"></i>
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
        <button className="heith rounded-circle"><i class="bi  bi-plus-lg"></i></button>
        <p>New</p>
      </div>
    </div>
  );
};

export default Profile;

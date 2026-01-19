import React from "react";
import image from "/src/assets/profileimg.avif"
import SmallNavbar from "./SmallNavbar";
import Default from "./Default";
const Messages = () => {
  return (
    <div className=" d-flex">
      <div className="sw-10">
        <SmallNavbar/>
      </div>
    <div className="message-body  w-35 ms-1">
      <div className="d-flex flex-column ">
        <div className="mx-3 d-flex justify-content-between align-items-center mt-3">
          <div className="d-flex gap-2 ">
            <h5><b>thaara._.offcl</b></h5>
            <i class="bi bi-chevron-down"></i>
          </div>
          <i class=" bp bi-pencil-square mb-2 me-2"></i>
        </div>
        <div>
          <i class="bn bi-search"></i>
          <input type="text" className="search" placeholder="Search"/>
        </div>
      </div>
      <div className="d-flex gap-3 m-3 mt-5">
        <div className="d-flex flex-column align-items-center">
        <img src={image} alt="" className="m-img image-fluid  rounded-circle"/>
        <p className="text-w-10">your note</p>
        </div>
      </div>
      <div>
        <div className="d-flex m-3 mt-0 justify-content-between ">
          <p><b>Messages</b></p>
          <p>Requests</p>
        </div>
      </div>
      <div className="d-flex flex-column gap-3 m-3">
        <div className="d-flex gap-3 ">
          <img src={image} alt="" className="ml-img rounded-circle"/>
          <div className="">
            <p className="m-1">Madhu</p>
            <p className="">you sent an attachment</p>
          </div>
        </div>
             <div className="d-flex gap-3 ">
          <img src={image} alt="" className="ml-img rounded-circle"/>
          <div className="">
            <p className="m-1">Madhu</p>
            <p className="">you sent an attachment</p>
          </div>
        </div>
      </div>
    </div>
    <div className=" w-100 d-flex align-items-center justify-content-center">
      <Default/>

    </div>
    </div>
  );
};

export default Messages;

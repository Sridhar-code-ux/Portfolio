import React from "react";
import pic from "../../public/photo1.jpg";
import photo from "../../public/pradip.jpg";
import { FaSquareFacebook } from "react-icons/fa6";
import { FaSquareInstagram } from "react-icons/fa6";
import { FaSquareYoutube } from "react-icons/fa6";
import { FaTelegram } from "react-icons/fa6";
import { ReactTyped, Typed } from "react-typed";
function Home() {
  return (
    <>
      <div
        name="Home"
        className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-20 "
      >
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 mt-12 md:mt-24 space-y-2 order-2 md:order-1">
            <span className="text-xl">Welcome In My Feed</span>
            <div className="flex space-x-1 text-2xl md:text-4xl">
              <h1>Hello, I'm a</h1>
              {/* <span className="text-red-700 font-bold">Editor</span> */}
              <ReactTyped
                className="text-red-700 font-bold"
                strings={["Editor", "video Maker", "Photo Editor"]}
                typeSpeed={40}
                backSpeed={50}
                loop={true}
              />
            </div>
            <br />
            <p className="text-sm md:text-md text-justify">
              Lorem ipsum dolor sit, amet consectetur adipisicing elit.
              syhsbyugjkshyhbuf Temporibus, aliquid beatae! Officiis ab quo amet
              doloribus.hx87hjsgx hsgy shhgyu sgyua dshif jhdiy djhfudjfh hfgh
              hgffhi jh ugnjsh gh shkjf njhfnfk jshiudhid jdhjashiu.
            </p>
            <br />
            {/* social media icons */}
            <div className=" space-y-2">
              <h1 className="font-bold">Availabe on</h1>
              <ul className="flex space-x-5">
                <li>
                  <a href="https://www.facebook.com/" target="_blank">
                    <FaSquareFacebook className="text-2xl cursor-pointer" />
                  </a>
                </li>
                <li>
                  <a href="https://www.instagram.com/" target="_blank">
                    <FaSquareInstagram className="text-2xl cursor-pointer" />
                  </a>
                </li>
                <li>
                  <a href="https://www.youtube.com/" target="_blank">
                    <FaSquareYoutube className="text-2xl cursor-pointer" />
                  </a>
                </li>
                <li>
                  <a href="https://t.me/" target="_blank">
                    <FaTelegram className="text-2xl cursor-pointer" />
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <br />
              <h1>Currently working as an freelance video editor</h1>
            </div>
          </div>
          <div className="md:w-1/2 md:ml-48 md:mt-20 mt-8 order-1">
            <img
              src={photo}
              className="rounded-full md:w-[450px] md:h-[450px] "
              alt=""
            />
            <br />
            <img src={pic} className="" alt="" />
          </div>
        </div>
      </div>
      <hr />
    </>
  );
}

export default Home;

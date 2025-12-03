import React from "react";
import { TiSocialTwitter } from "react-icons/ti";
import { MdOutlineContentPasteGo } from "react-icons/md";
import { RiAdvertisementLine } from "react-icons/ri";
import { SiHostinger } from "react-icons/si";
import { FcBusinessman } from "react-icons/fc";
import { FaRegUser } from "react-icons/fa6";
import { IoMdArrowRoundForward } from "react-icons/io";
import { FaFacebook } from "react-icons/fa";
import { RiTwitterXLine } from "react-icons/ri";
import { FaInstagram } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";



const Home = () => {
  return (
    <div className="w-full px-3 overflow-hidden">

  {/* trusted badge */}
  <div className="flex justify-center pt-20">
    <div className="flex border border-gray-300 rounded-3xl px-3 py-1 gap-3 items-center">
      <img className="w-16 h-6 rounded-xl" src="/assets/four Image  PM.png" alt="" />
      <p className="font-light text-xs sm:text-sm">Trusted by 10K+ people</p>
    </div>
  </div>

  {/* title */}
  <div className="flex flex-col text-center mt-5">
    <h1 className="font-bold text-gray-900 dark:text-gray-100 text-3xl sm:text-4xl md:text-[4rem]">
      Turing imagination into
    </h1>
    <h1 className="font-bold flex gap-2 justify-center text-3xl sm:text-4xl md:text-[4rem]">
      <span className="text-blue-500">digital</span>
      <span className="text-gray-900 dark:text-gray-100">impact.</span>
    </h1>
  </div>

  {/* description */}
  <div className="text-center font-light p-2 text-sm sm:text-base">
    <p>Creating meaningful connections and turning big ideas</p>
    <p>into interactive digital experiences.</p>
  </div>

  {/* hero image */}
  <div className="flex justify-center p-4 sm:p-8">
    <img className="h-72 sm:h-96 md:h-[550px] w-full max-w-4xl rounded-3xl object-cover"
      src="/assets/ChatGPT Image Nov 24, 2025, 08_32_05 AM.png" alt="hero" />
  </div>

  {/* trusted logos */}
  <div className="flex flex-col items-center pt-3 gap-8">
    <h1 className="font-light text-lg sm:text-xl">Trusted by Leading Companies</h1>
    <div className="flex flex-wrap justify-center gap-6 sm:gap-10 md:gap-14">
      <img className="w-24 sm:w-32 h-auto object-contain" src="/assets/free-microsoft-logo-icon-svg-download-png-1583108.webp" />
      <img className="w-24 sm:w-32 h-auto object-contain" src="/assets/airbnb.webp" />
      <img className="w-24 sm:w-32 h-auto object-contain" src="/assets/file-google-logo.webp" />
      <img className="w-24 sm:w-32 h-auto object-contain" src="/assets/zoom-logo-0.webp" />
      <img className="w-24 sm:w-32 h-auto object-contain" src="/assets/free-coinbase-logo.webp" />
    </div>
  </div>

  {/* services  */}
  <div className="flex flex-col items-center gap-12 pt-20">
    <div className="text-center space-y-2">
      <h1 className="font-bold text-4xl sm:text-5xl p-3">How can we help?</h1>
      <p className="text-lg sm:text-xl text-gray-500">
        From strategy to execution, we craft digital solutions that move your business forward.
      </p>
    </div>

    <div className="flex flex-col md:flex-row gap-8 md:gap-10 justify-center">
      
      {/* left column */}
      <div className="flex flex-col gap-8">
        {[
          { icon: <MdOutlineContentPasteGo />, title: "Advertising" },
          { icon: <RiAdvertisementLine />, title: "Content writing" }
        ].map((item, index) => (
          <div className="shadow-md p-8 sm:p-12 rounded-2xl flex gap-6 items-start" key={index}>
            <div className="h-14 w-14 rounded-full bg-gray-200 flex justify-center items-center text-3xl text-blue-600">
              {item.icon}
            </div>
            <div className="text-gray-600">
              <h1 className="text-xl sm:text-2xl font-bold pb-2">{item.title}</h1>
              <p className="text-sm sm:text-base">We turn bold ideas into powerful digital solutions that connect, engage...</p>
            </div>
          </div>
        ))}
      </div>

      {/* right column */}
      <div className="flex flex-col gap-8">
        {[
          { icon: <SiHostinger />, title: "Content writing" },
          { icon: <TiSocialTwitter />, title: "Social media" }
        ].map((item, index) => (
          <div className="shadow-md p-8 sm:p-12 rounded-2xl flex gap-6 items-start" key={index}>
            <div className="h-14 w-14 rounded-full bg-gray-200 flex justify-center items-center text-3xl text-blue-600">
              {item.icon}
            </div>
            <div className="text-gray-600">
              <h1 className="text-xl sm:text-2xl font-bold pb-2">{item.title}</h1>
              <p className="text-sm sm:text-base">We turn bold ideas into powerful digital solutions that connect...</p>
            </div>
          </div>
        ))}
      </div>

    </div>
  </div>

  {/* portfolio */}
  <div className="pt-28 px-4">
    <div className="text-center space-y-2 pb-16">
      <h1 className="font-bold text-4xl sm:text-5xl p-3">Our latest work</h1>
      <p className="text-lg sm:text-xl text-gray-500">Browse our portfolio of innovative digital projects.</p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 justify-items-center">
      {[
        ["/assets/our home1.png", "Mobile app marketing"],
        ["/assets/ourhome2.png", "Dashboard management"],
        ["/assets/ourhome3.png", "Fitness app promotion"],
      ].map(([img, title], i) => (
        <div className="w-full max-w-xs sm:max-w-sm">
          <img src={img} className="rounded-2xl w-full h-60 object-cover" />
          <h1 className="mt-3 font-bold text-xl text-gray-700">{title}</h1>
          <p className="text-gray-500 text-sm">We turn bold ideas into powerful digital solutions that connect...</p>
        </div>
      ))}
    </div>
  </div>

  {/* team */}
  <div className="flex flex-col items-center pt-28">
    <div className="text-center space-y-2 pb-16">
      <h1 className="font-bold text-4xl sm:text-5xl p-3">Meet the Team</h1>
      <p className="text-lg sm:text-xl text-gray-500">A passionate team dedicated to your brand’s success.</p>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      {[
        ["Haley Carter", "CEO & Founder"],
        ["James Walker", "Ads Manager"],
        ["Jessica Morgan", "Vice President"],
        ["Ashley Bennett", "Marketing & Sales"],
        ["Ashley Bennett", "Content Marketer"],
        ["Emily Parker", "Brand Strategist"],
        ["Ryan Mitchell", "Content Writer"],
        ["Megan Brooks", "Performance Manager"],
      ].map(([name, role]) => (
        <div className="flex items-center gap-4 shadow-md p-4 rounded-xl w-64" key={name}>
          <div className="h-14 w-14 rounded-full bg-gray-200 shadow-md flex justify-center items-center">
            <FcBusinessman className="text-4xl" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-700">{name}</h3>
            <p className="text-gray-500 text-sm">{role}</p>
          </div>
        </div>
      ))}
    </div>
  </div>

  {/* contact */}
  <div className="pt-28">
    <div className="text-center space-y-2 pb-14">
      <h1 className="font-bold text-4xl sm:text-5xl p-3">Reach out to us</h1>
      <p className="text-lg sm:text-xl text-gray-500">Let’s build something exceptional together.</p>
    </div>

    <div className="flex flex-col gap-8 items-center w-full">
      <div className="flex flex-col sm:flex-row gap-8">
        {["Your name", "Email id"].map((label) => (
          <div className="flex flex-col gap-2 w-full max-w-xs">
            <h3 className="font-semibold">{label}</h3>
            <div className="flex items-center gap-3 border border-gray-300 rounded-xl px-4 py-3">
              <FaRegUser className="text-gray-500 text-xl" />
              <input type="text" placeholder={`Enter your ${label.split(" ")[1]}`}
                className="outline-none flex-1 text-gray-700" />
            </div>
          </div>
        ))}
      </div>

      <div className="w-full max-w-2xl flex flex-col gap-4">
        <h3 className="font-semibold">Message</h3>
        <textarea className="border border-gray-300 rounded-xl px-4 py-3 h-32 outline-none text-gray-700"
          placeholder="Enter your message"></textarea>
        <button className="bg-blue-700 flex items-center justify-center gap-2 rounded-xl text-white w-36 h-12 mx-auto">
          Submit <IoMdArrowRoundForward />
        </button>
      </div>
    </div>
  </div>

  {/* footer */}
  <div className="m-14 pt-20">
    <div className="flex flex-col md:flex-row justify-between gap-10">
      <div className="flex flex-col gap-6 max-w-lg">
        <img src="/assets/logo.svg" alt="" className="w-40" />
        <p className="text-gray-500 leading-8">
          From strategy to execution, we craft digital solutions that move your business forward.
        </p>
        <div className="flex flex-wrap gap-6 text-gray-500 font-medium">
          {["Home", "Services", "Our work", "Testimonial"].map((m) => (
            <p className="cursor-pointer hover:text-gray-800">{m}</p>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-5 max-w-lg">
        <h1 className="text-2xl font-semibold text-gray-700">Subscribe to our newsletter</h1>
        <p className="text-gray-500 leading-7">
          The latest news, articles, and resources — sent weekly.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <input type="text" placeholder="Enter your email"
            className="border border-gray-300 rounded-xl px-4 py-3 flex-1 text-gray-600 outline-none" />
          <button className="bg-blue-700 rounded-xl text-white px-10 h-[3.3rem] hover:bg-blue-800 flex items-center justify-center gap-2">
            Submit <IoMdArrowRoundForward />
          </button>
        </div>
      </div>
    </div>

    <div className="w-full h-[1px] bg-gray-300 my-10"></div>

    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
      <p className="text-gray-500 text-sm">
        © 2025 agency.ai — All Rights Reserved.
      </p>
      <div className="flex gap-4">
        {[FaFacebook, RiTwitterXLine, FaInstagram, FaLinkedin].map((Icon, i) => (
          <a key={i} className="text-2xl text-gray-600 hover:text-gray-900 duration-200">
            <Icon />
          </a>
        ))}
      </div>
    </div>
  </div>

</div>
    
  );
};

export default Home;

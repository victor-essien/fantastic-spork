import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { FaChevronDown, FaChevronUp } from "react-icons/fa";
import Navbar from "./Navbar";

const Home = () => {
  const cards = [
    {
      title: "Car Detailing",
      time: "6:00 PM",
      img: "https://via.placeholder.com/250x150",
    },
    {
      title: "Dance Lesson",
      time: "8:00 AM",
      img: "https://via.placeholder.com/250x150",
    },
    {
      title: "Blowout",
      time: "10:15 AM",
      img: "https://via.placeholder.com/250x150",
    },
    {
      title: "Hair Appointment",
      time: "11:30 AM",
      img: "https://via.placeholder.com/250x150",
    },
    {
      title: "Personal Training",
      time: "2:00 PM",
      img: "https://via.placeholder.com/250x150",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleDropDown = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  // Reference to entire container
  const containerRef = useRef(null);
  // Scroll tracking relative to container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Section 1: moves a little slower (parallax)
  const section1Y = useTransform(scrollYProgress, [0, 1], [0, -100]);

  // Section 2: moves a bit faster (parallax)
  const section2Y = useTransform(scrollYProgress, [0, 1], [0, -200]);

  // Overlay opacity when Section 1 scrolls past
  // We fade in the overlay after ~30% scroll
  const overlayOpacity = useTransform(scrollYProgress, [0.3, 0.6], [0, 0.5]);

  return (
    <div className="relative w-full" ref={containerRef}>
      {/* Navbar */}
      <Navbar />
      <div>
        {/* Hero Section */}
        <section
          style={{ y: section1Y }}
          className="bg-[#4d779e] relative min-h-screen flex flex-col pt-24  items-center text-center px-4"
        >
          {/* Heading */}
          <h1 className="text-white text-4xl md:text-4xl max-w-3xl mb-6 font-bold heading">
            Flexible scheduling software <br></br> to help you succeed
          </h1>
          {/* SubHeading */}
          <p className="text-white text-sm md:text-xl max-w-2xl mb-8">
            With seamless client scheduling, secure payments, and workflow
            automation, all you have to do is show up on time.
          </p>
          {/* CTA Button */}
          <div>
            <button className="bg-white text-black font-semibold px-6 py-3 rounded-lg shadow hover:bg-gray-200 transition">
              Get started
            </button>
            <p className="text-white mt-2 text-sm">No credit card needed</p>
          </div>
          {/* Scrolling Cards */}
          {/* Smooth Scrolling Cards */}
          <div className="absolute bottom-[29px] w-full pb-2 overflow-hidden">
            <div className="flex animate-marquee">
              {[...cards, ...cards].map((card, index) => (
                <div
                  key={index}
                  className="w-84 flex-shrink-0 bg-white rounded-xl shadow-md overflow-hidden mx-2"
                >
                  <img
                    src={card.img}
                    alt={card.title}
                    className="w-full h-26 object-cover"
                  />
                  <div className="p-4 text-left">
                    <p className="text-gray-500 text-sm">{card.time}</p>
                    <h3 className="text-gray-900 font-semibold">
                      {card.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>
          </div>
          {/* Dark Overlay */}
          <motion.div
            style={{ opacity: overlayOpacity }}
            className="absolute inset-0 bg-black pointer-events-none"
          />
        </section>
<section className="flex flex-col items-center pt-16 pb-12 px-4 md:px-48 gap-9 bg-white">
  {/* First Row */}
  <div className="bg-[#e4e4e4] text-black flex flex-col md:flex-row items-center justify-between gap-6 md:gap-27 px-6 md:px-14 py-8 md:py-10 rounded-xl">
    {/* Text Section */}
    <div className="flex-1 text-left mb-4 md:mb-0">
      <h1 className="heading font-medium text-lg md:text-xl mb-4">
        Control your availability with online appointments
      </h1>
      <p className="text-sm md:text-base text-gray-700">
        Tools to help you schedule and earn on your own terms – customize exactly
        how and when clients can book with you, host virtual appointments or
        classes, and block off personal time. Grow your business with scheduling
        automation.
      </p>
    </div>

    {/* Image Section */}
    <div className="flex-1">
      <img
        src="https://via.placeholder.com/500x300"
        alt="alt text"
        className="w-full h-auto rounded-lg object-cover"
      />
    </div>
  </div>

  {/* Two Cards Row */}
  <div className="flex flex-col md:flex-row gap-8 w-full">
    {[1, 2].map((item) => (
      <div
        key={item}
        className="flex flex-col bg-[#e4e4e4] px-6 md:px-10 rounded-xl py-6 md:py-8 flex-1"
      >
        {/* Text Section */}
        <div className="mb-4">
          <h1 className="heading text-black font-medium text-lg md:text-xl mb-2">
            Enable automated appointment booking
          </h1>
          <p className="text-sm md:text-base text-gray-700">
            Seamlessly manage multiple locations with your online scheduler and
            let clients easily cancel or reschedule their own appointments. Send
            automated receipts as well as reminder notifications throughout the
            scheduling process to keep clients prompt.
          </p>
        </div>
        <div>
          <img
            src="https://via.placeholder.com/500x300"
            alt="alt text"
            className="w-full h-auto rounded-lg object-cover"
          />
        </div>
      </div>
    ))}
  </div>

  {/* Another Two Cards Row */}
  <div className="flex flex-col md:flex-row gap-8 w-full">
    {[3, 4].map((item) => (
      <div
        key={item}
        className="flex flex-col bg-[#e4e4e4] px-6 md:px-10 rounded-xl py-6 md:py-8 flex-1"
      >
        {/* Text Section */}
        <div className="mb-4">
          <h1 className="heading text-black font-medium text-lg md:text-xl mb-2">
            Enable automated appointment booking
          </h1>
          <p className="text-sm md:text-base text-gray-700">
            Seamlessly manage multiple locations with your online scheduler and
            let clients easily cancel or reschedule their own appointments. Send
            automated receipts as well as reminder notifications throughout the
            scheduling process to keep clients prompt.
          </p>
        </div>
        <div>
          <img
            src="https://via.placeholder.com/500x300"
            alt="alt text"
            className="w-full h-auto rounded-lg object-cover"
          />
        </div>
      </div>
    ))}
  </div>

  {/* Last Row */}
  <div className="bg-[#e4e4e4] text-black flex flex-col md:flex-row items-center justify-between gap-6 md:gap-27 px-6 md:px-14 py-8 md:py-10 rounded-xl">
    {/* Text Section */}
    <div className="flex-1 text-left mb-4 md:mb-0">
      <h1 className="heading font-medium text-lg md:text-xl mb-4">
        Control your availability with online appointments
      </h1>
      <p className="text-sm md:text-base text-gray-700">
        Tools to help you schedule and earn on your own terms – customize exactly
        how and when clients can book with you, host virtual appointments or
        classes, and block off personal time. Grow your business with scheduling
        automation.
      </p>
    </div>

    {/* Image Section */}
    <div className="flex-1">
      <img
        src="https://via.placeholder.com/500x300"
        alt="alt text"
        className="w-full h-auto rounded-lg object-cover"
      />
    </div>
  </div>

  {/* Final Call to Action */}
  <div className="flex flex-col py-10 items-center text-black text-center">
    {/* Heading */}
    <h1 className="text-2xl md:text-4xl max-w-3xl mb-6 font-bold heading">
      Automated booking software built <br /> to save you time
    </h1>
    {/* SubHeading */}
    <p className="text-sm md:text-xl max-w-2xl mb-12">
      Get a branded scheduling page that showcases your services and real-time
      availability. With easy payment and intake forms, your scheduler is
      everything your clients need to self-schedule appointments.
    </p>
    <button className="text-white rounded-lg text-sm font-medium px-4 py-3 bg-emerald-950">
      Get started
    </button>
  </div>
</section>


        <section className="items-center pt-16 pb-12 px-4 sm:px-8 md:px-14 lg:px-48 gap-9 bg-white">
  <div className="text-black flex flex-col md:flex-row items-start justify-between border-gray-300 border-b pb-11 gap-10">
    
    {/* Text Section */}
    <div className="flex-1 text-left">
      <h1 className="heading font-semibold text-2xl sm:text-3xl md:text-4xl leading-9 max-w-3xl mb-6">
        Delight clients with robust online booking options and payment tools
      </h1>

      {/* Dropdown 1 */}
      <div className="mb-4">
        <button
          onClick={() => toggleDropDown(1)}
          className="w-full flex justify-between items-center pb-4 border-gray-300 border-b mb-3"
        >
          <span className="text-sm font-medium">Seamless booking experience</span>
          {openIndex === 1 ? <FaChevronUp /> : <FaChevronDown />}
        </button>
        {openIndex === 1 && (
          <ul className="list-disc text-gray-400 px-6">
            <li className="mb-3">Allow client self-scheduling with Acuity’s scheduler</li>
            <li className="mb-3">Customize the booking page to match your brand</li>
            <li className="mb-3">Send automated appointment notifications and reminders</li>
            <li className="mb-3">Require clients to accept cancellation policies and terms</li>
          </ul>
        )}
      </div>

      {/* Dropdown 2 */}
      <div className="mb-4">
        <button
          onClick={() => toggleDropDown(2)}
          className="w-full flex justify-between items-center pb-4 border-gray-300 border-b mb-3"
        >
          <span className="text-sm font-medium">Customizable booking page</span>
          {openIndex === 2 ? <FaChevronUp /> : <FaChevronDown />}
        </button>
        {openIndex === 2 && (
          <ul className="list-disc text-gray-400 px-6">
            <li className="mb-3">Allow client self-scheduling with Acuity’s scheduler</li>
            <li className="mb-3">Customize the booking page to match your brand</li>
            <li className="mb-3">Send automated appointment notifications and reminders</li>
            <li className="mb-3">Require clients to accept cancellation policies and terms</li>
          </ul>
        )}
      </div>

      {/* Dropdown 3 */}
      <div className="mb-4">
        <button
          onClick={() => toggleDropDown(3)}
          className="w-full flex justify-between items-center pb-4 border-gray-300 border-b mb-3"
        >
          <span className="text-sm font-medium">Payment & Policy integration</span>
          {openIndex === 3 ? <FaChevronUp /> : <FaChevronDown />}
        </button>
        {openIndex === 3 && (
          <ul className="list-disc text-gray-400 px-6">
            <li className="mb-2">Allow client self-scheduling with Acuity’s scheduler</li>
            <li className="mb-2">Customize the booking page to match your brand</li>
            <li className="mb-2">Send automated appointment notifications and reminders</li>
            <li className="mb-2">Require clients to accept cancellation policies and terms</li>
          </ul>
        )}
      </div>
    </div>

    {/* Image Section */}
    <div className="flex-1">
      <img
        src="https://via.placeholder.com/500x300"
        alt="alt text"
        className="w-full h-auto rounded-lg object-cover"
      />
    </div>
  </div>
</section>

  <section className="items-center pt-16 pb-12 px-4 sm:px-8 md:px-14 lg:px-48 gap-9 bg-white">
  <div className="text-black flex flex-col md:flex-row items-start justify-between border-gray-300 border-b pb-11 gap-10">
    
    {/* Text Section */}
    <div className="flex-1 text-left">
      <h1 className="heading font-semibold text-2xl sm:text-3xl md:text-4xl leading-9 max-w-3xl mb-6">
        Delight clients with robust online booking options and payment tools
      </h1>

      {/* Dropdown 1 */}
      <div className="mb-4">
        <button
          onClick={() => toggleDropDown(1)}
          className="w-full flex justify-between items-center pb-4 border-gray-300 border-b mb-3"
        >
          <span className="text-sm font-medium">Seamless booking experience</span>
          {openIndex === 1 ? <FaChevronUp /> : <FaChevronDown />}
        </button>
        {openIndex === 1 && (
          <ul className="list-disc text-gray-400 px-6">
            <li className="mb-3">Allow client self-scheduling with Acuity’s scheduler</li>
            <li className="mb-3">Customize the booking page to match your brand</li>
            <li className="mb-3">Send automated appointment notifications and reminders</li>
            <li className="mb-3">Require clients to accept cancellation policies and terms</li>
          </ul>
        )}
      </div>

      {/* Dropdown 2 */}
      <div className="mb-4">
        <button
          onClick={() => toggleDropDown(2)}
          className="w-full flex justify-between items-center pb-4 border-gray-300 border-b mb-3"
        >
          <span className="text-sm font-medium">Customizable booking page</span>
          {openIndex === 2 ? <FaChevronUp /> : <FaChevronDown />}
        </button>
        {openIndex === 2 && (
          <ul className="list-disc text-gray-400 px-6">
            <li className="mb-3">Allow client self-scheduling with Acuity’s scheduler</li>
            <li className="mb-3">Customize the booking page to match your brand</li>
            <li className="mb-3">Send automated appointment notifications and reminders</li>
            <li className="mb-3">Require clients to accept cancellation policies and terms</li>
          </ul>
        )}
      </div>

      {/* Dropdown 3 */}
      <div className="mb-4">
        <button
          onClick={() => toggleDropDown(3)}
          className="w-full flex justify-between items-center pb-4 border-gray-300 border-b mb-3"
        >
          <span className="text-sm font-medium">Payment & Policy integration</span>
          {openIndex === 3 ? <FaChevronUp /> : <FaChevronDown />}
        </button>
        {openIndex === 3 && (
          <ul className="list-disc text-gray-400 px-6">
            <li className="mb-2">Allow client self-scheduling with Acuity’s scheduler</li>
            <li className="mb-2">Customize the booking page to match your brand</li>
            <li className="mb-2">Send automated appointment notifications and reminders</li>
            <li className="mb-2">Require clients to accept cancellation policies and terms</li>
          </ul>
        )}
      </div>
    </div>

    {/* Image Section */}
    <div className="flex-1">
      <img
        src="https://via.placeholder.com/500x300"
        alt="alt text"
        className="w-full h-auto rounded-lg object-cover"
      />
    </div>
  </div>
</section>
        

        <section className="px-3 bg-white pb-3">
  <div className="items-center pt-10 pb-8 md:pt-16 md:pb-12 px-4 md:px-12 lg:px-48 gap-9 bg-emerald-950 rounded-xl">
    <div className="text-white flex flex-col md:flex-row items-start justify-between gap-10 md:px-8 py-8">
      
      {/* Text Section */}
      <div className="flex-1 text-left">
        <h1 className="font-semibold text-2xl sm:text-3xl md:text-4xl leading-9 max-w-3xl mb-6">
          Knowing your name is only the beginning.
        </h1>
        <p className="text-sm sm:text-base">
          Our global award-winning team of real (awesome) humans proudly support over 250,000 customers. 
          Whatever you need, we'll be there to help you take over the world, one problem-solving conversation at a time.
        </p>
        <div className="flex flex-col gap-3 mt-6 text-white text-sm sm:text-base">
          <a className="underline" href="">Visit HealthCentre</a>
          <a className="underline" href="">Contact Us</a>
          <a className="underline" href="">Webinar</a>
          <a className="underline" href="">Blog</a>
        </div>
      </div>

      {/* Image Section */}
      <div className="flex-1">
        <img
          src="https://via.placeholder.com/500x300"
          alt="alt text"
          className="w-full h-auto rounded-lg object-cover"
        />
      </div>
    </div>
  </div>
</section>

      </div>
    </div>
  );
};

export default Home;

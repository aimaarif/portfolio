import React from "react";
import { motion } from "framer-motion";
import ResumeCard from "./ResumeCard";

const Experience = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.5 } }}
      className="w-full flex flex-col lgl:flex-row gap-10 lgl:gap-20"
    >
      <div>
        <div className="py-6 lgl:py-12 font-titleFont flex flex-col gap-4">
          <p className="text-sm text-designColor tracking-[4px]">KNOW HOW</p>
          <h2 className="text-3xl md:text-4xl font-bold">Experience</h2>
        </div>
        <div className="mt-3 lgl:mt-6 w-full h-[700px] border-l-[6px] border-l-black border-opacity-30 flex flex-col gap-10">
        <ResumeCard
            title="Python Developer"
            subTitle="DevAmaze"
            result="Mar(2025)-July(2025)"
            des="Built and optimized multiple web scraping tools to extract structured data from real estate, automotive, and business websites. I implemented smart solutions to handle rate limiting, IP blockage, and JavaScript-heavy pages using proxy rotation, request throttling, and headless browsers. Where available, I integrated APIs for more efficient and reliable data retrieval. My focus was on writing clean, modular code with strong error handling, ensuring robust and scalable scraping systems. These implementations significantly improved data accuracy, efficiency, and reliability across all projects."
          />
          <ResumeCard
            title="Web Developer"
            subTitle="STO UAF"
            result="May(2024)-Mar(2025)"
            des="Developed and maintained Stouaf.com, the university’s official platform for student societies, enabling event management, memberships, and success story sharing. Collaborated with coordinators to create responsive, user-friendly interfaces and implemented a centralized participation database to boost engagement and streamline operations."
            />
          <ResumeCard
            title="Web Developer"
            subTitle="Nexus Info (Remote)"
            result="Jan(2024)-Mar(2024)"
            des="Developed and deployed multiple web applications using Django, implementing secure authentication systems, session handling, and role-based access control. Built responsive front-end interfaces with HTML5, CSS3, and JavaScript, integrating them with Django views and templates. Implemented form validation at both client and server levels, connected forms to backend logic for database operations, and optimized query performance using Django ORM features."
          />
        </div>
      </div>
        
    </motion.div>
  );
};

export default Experience;

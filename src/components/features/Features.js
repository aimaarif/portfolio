import React from 'react'
import { AiFillAppstore } from "react-icons/ai";
import { FaMobile, FaGlobe } from "react-icons/fa";
import { SiProgress, SiAntdesign } from "react-icons/si";
import Title from '../layouts/Title';
import Card from './Card';

const Features = () => {
  return (
    <section
      id="features"
      className="w-full py-20 border-b-[1px] border-b-black"  
    >  
    
      <Title title="Features" des="My Expertise" />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-10">
        <Card
          title="Backend Development"
          des="I build robust, secure, and scalable server-side systems using Python, Django, and Firebase, ensuring smooth communication between applications, databases, and APIs. From designing application architecture to optimizing performance, I make sure everything runs efficiently behind the scenes."
         
        />
        <Card
          title="AI & Automation"
          des="I develop AI-powered solutions and automate workflows using Python, including web scraping for data collection and processing. These solutions save time, improve efficiency, and help turn raw data into actionable insights."
          icon={<AiFillAppstore />}
        />
        <Card
          title="DataBase Management"
          des="I design, manage, and optimize databases using MySQL and PostgreSQL, ensuring data is well-structured, secure, and quickly accessible. I also work with complex queries and database optimization for high performance."
          icon={<SiProgress />}
        />
        
        <Card
          title="Version Control"
          des="I use Git to manage code efficiently, track changes, and collaborate effectively with teams. My workflow ensures clean, organized code and smooth integration of new features without disrupting existing systems."
          icon={<SiAntdesign />}
        />
        <Card
          title="Deployment & Hosting"
          des="I deploy and maintain web applications on various hosting platforms, configure web servers, manage DNS, and ensure security. My focus is on reliable uptime, fast performance, and smooth updates."
          icon={<FaGlobe />}
        />
        <Card
          title="Problem Solving & Communication"
          des="I identify problems quickly, design effective solutions, and communicate ideas clearly. Whether working solo or in a team, I ensure smooth coordination and successful project delivery."
          icon={<FaMobile />}
        />
      </div>
    </section>
  );
}

export default Features
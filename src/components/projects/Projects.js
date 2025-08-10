import React from 'react'
import Title from '../layouts/Title'
import { book, ecom, a4, fertify, event, scrape } from "../../assets/index";
import ProjectsCard from './ProjectsCard';

const Projects = () => {
  return (
    <section
      id="projects"
      className="w-full py-20 border-b-[1px] border-b-black"
    >
      <div className="flex justify-center items-center text-center">
        <Title
          title="View My Projects And Give Feedback"
          des="My Projects"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 xl:gap-14">
      <ProjectsCard
          title="Web Scraping Automation Suite"
          des="Developed a collection of specialized web scraping scripts to automate data collection from multiple real estate, auction, and business listing platforms. These tools extract and process structured information such as property details, company profiles, jewelry business data, car auction listings, and realtor contact verification."
          src={scrape}
          githubLink="https://github.com/aimaarif/Web-Scraping-Scripts"
          liveLink=""
        />
        <ProjectsCard
          title="Student Societies Management Platform"
          des="Built a web platform for student societies to manage meetings, memberships, and competitions. Designed and implemented a centralized student participation database.  Enabled online event registration and success story sharing to boost engagement. Collaborated in a team of 3 members from concept to deployment."
          src={ecom}
          githubLink=""
          liveLink="https://stouaf.com/"
        />
        <ProjectsCard
          title="Event Collab"
          des="Developed a full-featured Flutter application to streamline event participation and enhance collaboration between stakeholders such as organizers, attendees, sponsors, vendors, and volunteers. Addressed the lack of unified platforms by implementing role-based onboarding and dynamic access control, enabling each stakeholder to interact meaningfully within their scope."
          src={event}
          githubLink="https://github.com/aimaarif/Event-Collab"
          liveLink=""
        />
        <ProjectsCard
          title="A4 Studio"
          des="This art gallery platform, built with Django, offers a curated collection of images organized into various themes. Users can browse, explore, and download images, add them to their wishlist, and leave reviews. The platform also allows users to upload their own artwork, view details about each image, and mark other users as favorites.
          "
          src={a4}
          githubLink="https://www.github.com/aimaarif/A4-STUDIO"
          liveLink=""
        />
        <ProjectsCard
          title="Agriculture Blog Platform"
          des="Developed a structured blog platform with category-based navigation for agricultural content. Implemented a user-friendly CMS for content creation and management. Delivered a responsive, SEO-optimized, and scalable architecture."
          src={fertify}
          githubLink="https://github.com/aimaarif/Fertify-Consultants"
          liveLink="https://fertifyconsultants.com"
        />
        <ProjectsCard
          title="Book Reommendation  system"
          des="Built a recommendation system by utilizing machine learning approaches like embedding matrix and term 
          frequency to get auto recommendations. Users just simply need to rate some books and will start getting 
          the recommendations."
          src={book}
          githubLink="https://www.github.com/aimaarif/Books-Recommendation-system"
          liveLink=""
        />
      </div>
    </section>
  );
}

export default Projects
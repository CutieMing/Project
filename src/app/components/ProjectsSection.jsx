"use client";
import React, { useState, useRef } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";
import { motion, useInView } from "framer-motion";

const projectsData = [
  {
    id: 1,
    title: "React Portfolio Website",
    description: "A Portfolio of myself",
    image: "/images/projects/ruffa.png",
    tag: ["All",],
    gitUrl: "/",
    previewUrl: "/",
  },
{
  id: 2,
  title: "E-commerce",
  description: "Project in AppsDev",
  image: "/images/projects/ruffa4.png",
  tag: ["All",],
  gitUrl: "/",
  previewUrl: "https://appsdev-project-ecommers.vercel.app/"
},
  {
  id: 3,
  title: "Tealive Sales Report",
  description: "Project in Business Analytics",
  image: "/images/projects/ruffa3.png",
  tag: ["All",],
  gitUrl: "/",
  previewUrl: "https://tealive-analytic.vercel.app/?fbclid=IwY2xjawPwDMxleHRuA2FlbQIxMABicmlkETFBY2NrQnhYUWlNU0RBWmJLc3J0YwZhcHBfaWQQMjIyMDM5MTc4ODIwMDg5MgABHkpp0-lt0KkwrAZSrOk2Axuaqp6gnjsJiShlxqaz9rrGw-GOJov7Cgl4rsul_aem_QkAWEC3WF6RgWPb9r60jXQ"
}
  
];

const ProjectsSection = () => {
  const [tag, setTag] = useState("All");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleTagChange = (newTag) => {
    setTag(newTag);
  };

  const filteredProjects = projectsData.filter((project) =>
    project.tag.includes(tag)
  );

  const cardVariants = {
    initial: { y: 50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  return (
    <section id="projects">
      <h2 className="text-center text-4xl font-bold text-white mt-4 mb-8 md:mb-12">
        My Projects
      </h2>
      <div className="text-white flex flex-row justify-center items-center gap-2 py-6">
     
            </div>
      <ul ref={ref} className="grid md:grid-cols-3 gap-8 md:gap-12">
        {filteredProjects.map((project, index) => (
          <motion.li
            key={index}
            variants={cardVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.3, delay: index * 0.4 }}
          >
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              imgUrl={project.image}
              gitUrl={project.gitUrl}
              previewUrl={project.previewUrl}
            />
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectsSection;

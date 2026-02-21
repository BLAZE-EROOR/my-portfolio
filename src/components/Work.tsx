import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    number: "01",
    name: "ARC Pay App",
    category: "Blockchain / Web3",
    tools: "React, Solidity, Web3.js, Vercel",
    link: "https://arc-pay-app.vercel.app/",
    image: "/images/arc-pay.svg",
  },
  {
    number: "02",
    name: "Skill Swap",
    category: "Web App / Community",
    tools: "HTML, CSS, JavaScript, React",
    link: "#",
    image: "/images/skill-swap.svg",
  },
  {
    number: "03",
    name: "Money Manager",
    category: "Finance / Web App",
    tools: "HTML, CSS, JavaScript",
    link: "#",
    image: "/images/money-manager.svg",
  },
  {
    number: "04",
    name: "Coming Soon",
    category: "Blockchain",
    tools: "Web3, Solidity, React",
    link: "#",
    image: "/images/coming-soon.svg",
  },
  {
    number: "05",
    name: "Coming Soon",
    category: "AI / Automation",
    tools: "Python, AI APIs",
    link: "#",
    image: "/images/coming-soon.svg",
  },
  {
    number: "06",
    name: "Coming Soon",
    category: "Social Media",
    tools: "Content, Editing, Strategy",
    link: "#",
    image: "/images/coming-soon.svg",
  },
];

const Work = () => {
  useEffect(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const rectLeft = document
        .querySelector(".work-container")!
        .getBoundingClientRect().left;
      const rect = box[0].getBoundingClientRect();
      const parentWidth = box[0].parentElement!.getBoundingClientRect().width;
      let padding: number =
        parseInt(window.getComputedStyle(box[0]).padding) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={index}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{project.number}</h3>
                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
                {project.link !== "#" && (
                  <a
                    href={project.link}
                    target="_blank"
                    style={{ color: "#c481ff", fontSize: "14px" }}
                  >
                    View Project ↗
                  </a>
                )}
              </div>
              <WorkImage image={project.image} alt={project.name} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;

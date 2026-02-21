import {
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa6";
import "./styles/SocialIcons.css";
import { TbNotes } from "react-icons/tb";
import { useEffect } from "react";
import HoverLinks from "./HoverLinks";

const SocialIcons = () => {
  useEffect(() => {
    const social = document.getElementById("social") as HTMLElement;

    social.querySelectorAll("span").forEach((item) => {
      const elem = item as HTMLElement;
      const link = elem.querySelector("a") as HTMLElement;

      const rect = elem.getBoundingClientRect();
      let mouseX = rect.width / 2;
      let mouseY = rect.height / 2;
      let currentX = 0;
      let currentY = 0;

      const updatePosition = () => {
        currentX += (mouseX - currentX) * 0.1;
        currentY += (mouseY - currentY) * 0.1;

        link.style.setProperty("--siLeft", `${currentX}px`);
        link.style.setProperty("--siTop", `${currentY}px`);

        requestAnimationFrame(updatePosition);
      };

      const onMouseMove = (e: MouseEvent) => {
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (x < 40 && x > 10 && y < 40 && y > 5) {
          mouseX = x;
          mouseY = y;
        } else {
          mouseX = rect.width / 2;
          mouseY = rect.height / 2;
        }
      };

      document.addEventListener("mousemove", onMouseMove);

      updatePosition();

      return () => {
        elem.removeEventListener("mousemove", onMouseMove);
      };
    });
  }, []);

  return (
    <div className="icons-section">
      <div className="social-icons" data-cursor="icons" id="social">
        <span>
          <a href="https://github.com/BLAZE-EROOR" target="_blank">
            <FaGithub />
          </a>
        </span>
        <span>
          <a href="https://www.linkedin.com/in/amanverma1005ed/" target="_blank">
            <FaLinkedinIn />
          </a>
        </span>
        <span>
          <a href="https://www.instagram.com/staydevinee" target="_blank">
            <FaInstagram />
          </a>
        </span>
      </div>
      <div style={{
        position: "absolute",
        bottom: "20px",
        right: "0",
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: "2px",
      }}>
        <a className="resume-button" href="#" style={{ position: "relative", bottom: "auto", right: "auto" }}>
          <HoverLinks text="RESUME" />
          <span>
            <TbNotes />
          </span>
        </a>
        <p style={{
          fontSize: "9px",
          color: "#c481ff",
          opacity: 0.55,
          letterSpacing: "2.5px",
          margin: 0,
          textTransform: "uppercase",
          fontFamily: "sans-serif",
        }}>coming soon</p>
      </div>
    </div>
  );
};

export default SocialIcons;

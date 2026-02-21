import { PropsWithChildren, useEffect, useState } from "react";
import "./styles/Landing.css";

const WORDS = ["Student", "Developer"];
const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

const Landing = ({ children }: PropsWithChildren) => {
  const [index, setIndex] = useState(0);
  const [topText, setTopText] = useState(WORDS[0]);
  const [bottomText, setBottomText] = useState(WORDS[1]);

  useEffect(() => {
    const interval = setInterval(() => {
      const nextIndex = (index + 1) % WORDS.length;
      const nextTop = WORDS[nextIndex];
      const nextBottom = WORDS[(nextIndex + 1) % WORDS.length];
      let iteration = 0;

      const scramble = setInterval(() => {
        setTopText(
          nextTop.split("").map((_, i) => {
            if (i < iteration) return nextTop[i];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          }).join("")
        );
        setBottomText(
          nextBottom.split("").map((_, i) => {
            if (i < iteration) return nextBottom[i];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          }).join("")
        );
        iteration += 0.5;
        if (iteration >= Math.max(nextTop.length, nextBottom.length)) {
          clearInterval(scramble);
          setIndex(nextIndex);
        }
      }, 50);
    }, 3000);

    return () => clearInterval(interval);
  }, [index]);

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              AMAN
              <br />
              <span>VERMA</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3>A Creative</h3>
            <div style={{ position: "relative", lineHeight: "1" }}>

              {/* TOP word — purple, fades only at very bottom 10% */}
              <h2
                className="landing-info-h2"
                style={{
                  margin: 0,
                  lineHeight: "1",
                  WebkitMaskImage: "linear-gradient(to bottom, rgba(255,255,255,1) 100%, rgba(255,255,255,0) 100%)",
                  maskImage: "linear-gradient(to bottom, rgba(255,255,255,1) 100%, rgba(255,255,255,0) 100%)",
                }}
              >
                {topText}
              </h2>

              {/* BOTTOM word — 100% solid white, NO fading at all */}
              <h2
                className="landing-info-h2 landing-bottom"
                style={{
                  margin: 0,
                  marginTop: "-35px",
                  lineHeight: "1",
                  color: "white",
                  position: "relative",
                  zIndex: 2,
                  opacity: 1,
                }}
              >
                {bottomText}
              </h2>

            </div>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;

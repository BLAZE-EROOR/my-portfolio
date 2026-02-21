import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>High School</h4>
                <h5>St. Joseph Sr. Sec. School</h5>
              </div>
              <h3>2022</h3>
            </div>
            <p>
              Completed my schooling from St. Joseph Sr. Sec. School, where
              I built a strong foundation in science and mathematics, which
              sparked my deep interest in technology and programming.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Crypto Trader</h4>
                <h5>Self-Taught & Independent</h5>
              </div>
              <h3>2019</h3>
            </div>
            <p>
              Started trading in the crypto market with 6+ years of
              hands-on experience. Developed deep knowledge of DeFi, market
              analysis, and blockchain ecosystems as both a trader and a
              researcher.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech CSE — Blockchain</h4>
                <h5>Sharda University</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Currently pursuing B.Tech in Computer Science Engineering
              with specialization in Blockchain at Sharda University
              (2024–2028). Actively building real-world Web3 projects and
              exploring blockchain development.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;

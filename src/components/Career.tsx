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
                <h4>AI / LLM Training</h4>
                <h5>Outlier.ai · Remote</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Contributed to AI and LLM training and evaluation across multiple
              projects (including Aether, White Wolf, Flamingo, Hopper, and Nexus),
              strengthening reasoning, coherence, and language fluency. Delivered
              structured feedback in an asynchronous remote setup to improve model
              alignment, accuracy, and response relevance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;

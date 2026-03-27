import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My<span> Education</span>
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in CSE (AI & ML)</h4>
                <h5>Neil Gogte Institution Of Technology</h5>
              </div>
              <h3>2022-Pres</h3>
            </div>
            <p>
              Undergraduate degree focusing on Artificial Intelligence and Machine Learning.
              Current CGPA: 8.68/10.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Intermediate (12th Standard)</h4>
                <h5>Narayana Junior College</h5>
              </div>
              <h3>2020-2022</h3>
            </div>
            <p>
              Completed higher secondary education with a strong foundation in sciences and mathematics.
              Graduated with a percentage of 98%.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;

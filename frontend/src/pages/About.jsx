import "./About.css";

function About() {
  return (
    <div className="about-page">

      {/* About Hero */}
      <section className="about-hero">
        <h1>About CivicConnect</h1>

        <p>
          CivicConnect is a platform that connects citizens
          with their communities and makes it easier to report
          local problems and improve neighbourhoods.
        </p>
      </section>


      {/* About Content */}
      <section className="about-content">

        <div className="about-card">
          <div className="about-icon">🏙️</div>

          <h2>Our Mission</h2>

          <p>
            Our mission is to make it simple for citizens to
            report local problems such as damaged roads,
            garbage, broken street lights and other civic issues.
          </p>
        </div>


        <div className="about-card">
          <div className="about-icon">🤝</div>

          <h2>Our Goal</h2>

          <p>
            We want to create a strong connection between
            citizens and their communities so that local
            problems can be reported and addressed more easily.
          </p>
        </div>


        <div className="about-card">
          <div className="about-icon">🌱</div>

          <h2>Our Vision</h2>

          <p>
            Our vision is to build cleaner, safer and better
            communities where every citizen can contribute
            towards positive change.
          </p>
        </div>

      </section>


      {/* How CivicConnect Helps */}
      <section className="about-help">

        <h2>How CivicConnect Helps</h2>

        <p>
          CivicConnect provides citizens with an easy way to
          report issues in their local area. Users can provide
          details about a problem, add its location and upload
          an image to help explain the issue.
        </p>

      </section>

    </div>
  );
}

export default About;
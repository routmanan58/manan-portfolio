const projects = [

  {
    number: "01",

    title:
      "AI Based Personal Advertising System",

    description:
      "An AI-driven advertising system that analyzes user behavior and interests to provide personalized advertisements.",

    technologies: [
      "Python",
      "TensorFlow",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Flask"
    ]
  },


  {
    number: "02",

    title:
      "Automated OMR Evaluation & Scoring System",

    description:
      "An AI-powered OMR evaluation system that processes scanned answer sheets and automatically evaluates multiple-choice answers.",

    technologies: [
      "Python",
      "OpenCV",
      "NumPy",
      "Pandas",
      "Streamlit",
      "Computer Vision"
    ]
  },


  {
    number: "03",

    title:
      "AI Traffic Monitoring System",

    description:
      "An AI-based traffic monitoring project focused on intelligent traffic analysis and computer vision.",

    technologies: [
      "Python",
      "AI",
      "Computer Vision"
    ]
  }

];


function Projects() {

  return (

    <section
      id="projects"
      className="portfolio-section"
    >

      <div className="container">

        <div className="section-title">

          <span>
            MY WORK
          </span>

          <h2>
            Featured Projects
          </h2>

          <p>
            Some of the projects I have worked on.
          </p>

        </div>


        <div className="row g-4">

          {projects.map(
            (project) => (

              <div
                className="col-lg-4"
                key={project.number}
              >

                <div className="project-card">

                  <div className="project-number">
                    {project.number}
                  </div>


                  <div className="project-icon">

                    <i className="bi bi-code-square"></i>

                  </div>


                  <h3>
                    {project.title}
                  </h3>


                  <p>
                    {project.description}
                  </p>


                  <div className="project-tags">

                    {project.technologies.map(
                      (technology) => (

                        <span
                          key={technology}
                        >
                          {technology}
                        </span>

                      )
                    )}

                  </div>

                </div>

              </div>

            )
          )}

        </div>

      </div>

    </section>

  );

}

export default Projects;
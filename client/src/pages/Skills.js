const skillGroups = [

  {
    title: "Programming",
    icon: "bi-code-slash",

    skills: [
      "JavaScript",
      "Python",
      "SQL"
    ]
  },


  {
    title: "Frontend",
    icon: "bi-window",

    skills: [
      "HTML",
      "CSS",
      "React",
      "Bootstrap",
      "JavaScript"
    ]
  },


  {
    title: "Backend",
    icon: "bi-server",

    skills: [
      "Node.js",
      "Express.js",
      "REST API"
    ]
  },


  {
    title: "Database",
    icon: "bi-database",

    skills: [
      "MongoDB",
      "Mongoose"
    ]
  },


  {
    title: "AI / Machine Learning",
    icon: "bi-robot",

    skills: [
      "Machine Learning",
      "TensorFlow",
      "Scikit-learn",
      "OpenCV",
      "Pandas",
      "NumPy"
    ]
  },


  {
    title: "Tools",
    icon: "bi-tools",

    skills: [
      "GitHub",
      "VS Code",
      "Google Colab"
    ]
  }

];


function Skills() {

  return (

    <section
      id="skills"
      className="portfolio-section dark-section"
    >

      <div className="container">

        <div className="section-title">

          <span>
            MY SKILLS
          </span>

          <h2>
            Technologies I Know
          </h2>

          <p>
            Technologies and tools I have
            worked with.
          </p>

        </div>


        <div className="row g-4">

          {skillGroups.map(
            (group) => (

              <div
                className="col-md-6 col-lg-4"
                key={group.title}
              >

                <div className="skill-card">

                  <div className="skill-icon">

                    <i
                      className={`bi ${group.icon}`}
                    ></i>

                  </div>


                  <h3>
                    {group.title}
                  </h3>


                  <div className="skill-tags">

                    {group.skills.map(
                      (skill) => (

                        <span
                          key={skill}
                        >
                          {skill}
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

export default Skills;
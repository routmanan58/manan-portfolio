function Home() {

  return (

    <section
      id="home"
      className="home-section"
    >

      <div className="container">

        <div className="row align-items-center">

          <div className="col-lg-7">

            <span className="hero-label">
              CSE • AIML • DEVELOPER
            </span>


            <h1>

              Hi, I'm{" "}

              <span>
                Manan Rout
              </span>

            </h1>


            <h2>
              CSE-AIML Student & Developer
            </h2>


            <p className="hero-description">

              I am interested in Artificial
              Intelligence, Machine Learning
              and modern web development.
              I enjoy building practical
              projects and learning new
              technologies.

            </p>


            <div className="hero-buttons">

              <a
                href="#projects"
                className="btn btn-primary"
              >

                View Projects

                <i className="bi bi-arrow-right ms-2"></i>

              </a>


              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light"
              >
              <i className="bi bi-file-earmark-pdf me-2"></i>
              View Resume
              </a>

            </div>


            <div className="social-links">

              <a
                href="https://github.com/routmanan58"
                target="_blank"
                rel="noreferrer"
              >
                <i className="bi bi-github"></i>
              </a>


              <a
                href="https://www.linkedin.com/in/manan-rout-808744358/"
                target="_blank"
                rel="noreferrer"
              >
                <i className="bi bi-linkedin"></i>
              </a>


              <a
                href="mailto:mananrout584@gmail.com"
              >
                <i className="bi bi-envelope"></i>
              </a>

            </div>

          </div>


          <div className="col-lg-5">

            <div className="profile-card">

              <div className="profile-image">

                MR

              </div>


              <h3>
                Manan Rout
              </h3>


              <p>
                B.Tech CSE - AIML
              </p>


              <div className="profile-details">

                <div>

                  <strong>
                    7.34
                  </strong>

                  <span>
                    CGPA
                  </span>

                </div>


                <div>

                  <strong>
                    3+
                  </strong>

                  <span>
                    Projects
                  </span>

                </div>


                <div>

                  <strong>
                    AIML
                  </strong>

                  <span>
                    Specialization
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}

export default Home;
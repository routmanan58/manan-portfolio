function About() {

  return (

    <section
      id="about"
      className="portfolio-section"
    >

      <div className="container">

        <div className="section-title">

          <span>
            ABOUT ME
          </span>

          <h2>
            Who I Am
          </h2>

          <p>
            A little introduction about me,
            my education and interests.
          </p>

        </div>


        <div className="row g-4">

          <div className="col-lg-7">

            <div className="content-card">

              <h3>
                Hello, I'm Manan
              </h3>


              <p>

                I am a B.Tech Computer Science
                and Engineering student specializing
                in Artificial Intelligence and
                Machine Learning.

              </p>


              <p>

                I am interested in Artificial
                Intelligence, Machine Learning,
                computer vision and web development.

              </p>


              <p>

                I enjoy creating practical projects,
                solving programming problems and
                continuously improving my technical
                skills.

              </p>

            </div>

          </div>


          <div className="col-lg-5">

            <div className="content-card">

              <div className="info-row">

                <i className="bi bi-mortarboard"></i>

                <div>

                  <small>
                    Degree
                  </small>

                  <strong>
                    B.Tech CSE-AIML
                  </strong>

                </div>

              </div>


              <div className="info-row">

                <i className="bi bi-building"></i>

                <div>

                  <small>
                    College
                  </small>

                  <strong>
                    Siddhartha Institute
                    of Technology and Sciences
                  </strong>

                </div>

              </div>


              <div className="info-row">

                <i className="bi bi-geo-alt"></i>

                <div>

                  <small>
                    Location
                  </small>

                  <strong>
                    Narapally
                  </strong>

                </div>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>

  );

}

export default About;
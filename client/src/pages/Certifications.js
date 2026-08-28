const certifications = [

  {
    title:
      "AI in Traffic Monitoring System",

    date:
      "July 2025",

    icon:
      "bi-camera-video"
  },


  {
    title:
      "AI Based Personal Advertising System",

    date:
      "April 2026",

    icon:
      "bi-megaphone"
  },


  {
    title:
      "Web Development Using AI Tools",

    date:
      "January 2024",

    icon:
      "bi-code-slash"
  },


  {
    title:
      "Generative AI",

    date:
      "May 2025",

    icon:
      "bi-robot"
  }

];


function Certifications() {

  return (

    <section
      id="certifications"
      className="portfolio-section"
    >

      <div className="container">

        <div className="section-title">

          <span>
            CERTIFICATIONS
          </span>

          <h2>
            Courses & Certifications
          </h2>

        </div>


        <div className="row g-4">

          {certifications.map(
            (certificate) => (

              <div
                className="col-md-6"
                key={certificate.title}
              >

                <div className="certificate-card">

                  <div className="certificate-icon">

                    <i
                      className={`bi ${certificate.icon}`}
                    ></i>

                  </div>


                  <div>

                    <h4>
                      {certificate.title}
                    </h4>

                    <span>
                      {certificate.date}
                    </span>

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

export default Certifications;
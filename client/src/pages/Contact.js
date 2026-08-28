import { useState } from "react";

function Contact() {

  const [form, setForm] = useState({

    name: "",
    email: "",
    message: ""

  });


  const [status, setStatus] =
    useState("");


  const handleChange = (e) => {

    setForm({

      ...form,

      [e.target.name]:
        e.target.value

    });

  };


  const handleSubmit =
    async (e) => {

      e.preventDefault();

      setStatus("Sending...");


      try {

        const response =
          await fetch(
            "https://your-backend.onrender.com/api/contact",
            {

              method: "POST",

              headers: {
                "Content-Type":
                  "application/json"
              },

              body:
                JSON.stringify(form)

            }
          );


        const data =
          await response.json();


        if (!response.ok) {

          throw new Error(
            data.message
          );

        }


        setStatus(
          "Message sent successfully!"
        );


        setForm({

          name: "",
          email: "",
          message: ""

        });

      }

      catch (error) {

        setStatus(
          "Failed to send message."
        );

      }

    };


  return (

    <section
      id="contact"
      className="portfolio-section dark-section"
    >

      <div className="container">

        <div className="section-title">

          <span>
            CONTACT
          </span>

          <h2>
            Get In Touch
          </h2>

          <p>
            Have a question or want to connect?
            Send me a message.
          </p>

        </div>


        <div className="row g-5">


          <div className="col-lg-5">

            <div className="contact-card">

              <h3>
                Let's Connect
              </h3>

              <p>

                I'm interested in connecting
                with people, discussing projects
                and exploring new opportunities.

              </p>


              <div className="contact-detail">

                <i className="bi bi-envelope"></i>

                <div>

                  <small>
                    Email
                  </small>

                  <a href="mailto:mananrout584@gmail.com">
                    mananrout584@gmail.com
                  </a>

                </div>

              </div>


              <div className="contact-detail">

                <i className="bi bi-phone"></i>

                <div>

                  <small>
                    Phone
                  </small>

                  <a href="tel:+916301959280">
                    +91 63019 59280
                  </a>

                </div>

              </div>


              <div className="contact-detail">

                <i className="bi bi-linkedin"></i>

                <div>

                  <small>
                    LinkedIn
                  </small>

                  <a
                    href="https://www.linkedin.com/in/manan-rout-808744358/"
                    target="_blank"
                    rel="noreferrer"
                  >
                    LinkedIn Profile
                  </a>

                </div>

              </div>


              <div className="contact-detail">

                <i className="bi bi-github"></i>

                <div>

                  <small>
                    GitHub
                  </small>

                  <a
                    href="https://github.com/routmanan58"
                    target="_blank"
                    rel="noreferrer"
                  >
                    GitHub Profile
                  </a>

                </div>

              </div>

            </div>

          </div>


          <div className="col-lg-7">

            <form
              className="contact-form"
              onSubmit={handleSubmit}
            >

              <div className="row g-4">

                <div className="col-md-6">

                  <label>
                    Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    required
                  />

                </div>


                <div className="col-md-6">

                  <label>
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Your email"
                    required
                  />

                </div>


                <div className="col-12">

                  <label>
                    Message
                  </label>

                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows="6"
                    placeholder="Your message"
                    required
                  />

                </div>


                <div className="col-12">

                  <button
                    type="submit"
                    className="btn btn-primary"
                  >

                    Send Message

                    <i className="bi bi-send ms-2"></i>

                  </button>


                  {status && (

                    <span className="form-status">
                      {status}
                    </span>

                  )}

                </div>

              </div>

            </form>

          </div>

        </div>

      </div>

    </section>

  );

}

export default Contact;
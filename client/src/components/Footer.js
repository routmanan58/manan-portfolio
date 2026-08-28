function Footer() {

  return (

    <footer className="portfolio-footer">

      <div className="container">

        <div className="row align-items-center">

          <div className="col-md-6">

            <h5>
              Manan Rout
            </h5>

            <p>
              CSE-AIML Student & Developer
            </p>

          </div>


          <div className="col-md-6 text-md-end">

            <a
              href="https://github.com/routmanan58"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <i className="bi bi-github"></i>
            </a>


            <a
              href="https://www.linkedin.com/in/manan-rout-808744358/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <i className="bi bi-linkedin"></i>
            </a>


            <a
              href="mailto:mananrout584@gmail.com"
              aria-label="Email"
            >
              <i className="bi bi-envelope"></i>
            </a>

          </div>

        </div>


        <hr />


        <p className="copyright">

          © 2026 Manan Rout.
          All Rights Reserved.

        </p>

      </div>

    </footer>

  );

}

export default Footer;
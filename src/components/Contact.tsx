import { MdArrowOutward, MdCopyright } from "react-icons/md";
import "./styles/Contact.css";

const Contact = () => {
  return (
    <div className="contact-section section-container" id="contact">
      <div className="contact-container">
        <h3>Contact</h3>
        <div className="contact-flex">
          <div className="contact-box">
            <h4>Connect</h4>
            <p>
              <a
                href="mailto:saralekshitija@gmail.com"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                saralekshitija@gmail.com
              </a>
            </p>
            <p>
              <a href="tel:+918421567557" data-cursor="disable">
                +91 84215 67557
              </a>
              {" · "}
              Pune, India
            </p>
            <p>
              <a
                href="https://www.linkedin.com/in/kshitija-sarale"
                target="_blank"
                rel="noreferrer"
                data-cursor="disable"
              >
                LinkedIn — kshitija-sarale
              </a>
            </p>
            <h4>Education</h4>
            <p>
              Bachelor of Dental Surgery (BDS), DY Patil Dental School, Pune —
              2021–2026
            </p>
          </div>
          <div className="contact-box">
            <h4>Social</h4>
            <a
              href="https://github.com/kshitijasarale"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              GitHub <MdArrowOutward />
            </a>
            <a
              href="https://www.linkedin.com/in/kshitija-sarale"
              target="_blank"
              rel="noreferrer"
              data-cursor="disable"
              className="contact-social"
            >
              LinkedIn <MdArrowOutward />
            </a>
          </div>
          <div className="contact-box">
            <h2>
              Designed and Developed <br /> by <span>Kshitija Sarale</span>
            </h2>
            <h5>
              <MdCopyright /> 2026
            </h5>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

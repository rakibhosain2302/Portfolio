import { Row, Col, Form } from "react-bootstrap";
import { PiTargetBold } from "react-icons/pi";
import { MdAttachEmail } from "react-icons/md";
import { BsTelephoneForwardFill } from "react-icons/bs";
import { IoLocation } from "react-icons/io5";
import GlareHover from "./GlareHover/GlareHover";
import AuroraText from "./GradientText/AuroraText";

import "../styles/Contact.css";

const Contact = () => {
  // No backend yet: open the visitor's mail app with the message pre-filled
  // instead of reloading the page.
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const subject = data.get("subject") || "Portfolio enquiry";
    const body = `${data.get("message") || ""}\n\n— ${data.get("name") || ""} (${data.get("email") || ""})`;
    window.location.href = `mailto:rakibhosain.webdev@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="contact-section text-center">
      <div className="container">
        <h1 className="header-title mb-4">
          <PiTargetBold className="me-2 pop-up-icon" size={20} loading="lazy" />
          Get in Touch
        </h1>
        <Row className="text-center mb-5">
          <Col>
            <h1 className="contact-title head-text">
              Let’s <AuroraText>Contract Me</AuroraText>
            </h1>
            <p className="contact-subtitle p-text serv-mb">
              Ready to build something great? Let’s collaborate and turn your
              ideas into powerful digital solutions.
            </p>
          </Col>
        </Row>

        <Row className="contact-row g-4">
          <div className="col-md-12 col-lg-6 col-12 contact-info text-start">
            <div className="cont-title">
              <strong>Need More Info?</strong>
              <h4>I&apos;d Love to hear From You!</h4>
            </div>
            <div className="custom-card mb-3">
              <div className="info-item">
                <h5 className="info-icon"><MdAttachEmail className="me-4 icon-info" loading="lazy" /></h5>
                <div>
                  <strong className="con-title">Email:</strong>
                  <p>
                    <a href="mailto:rakibhosain.webdev@gmail.com" className="con-info">rakibhosain.webdev@gmail.com</a>
                  </p>
                </div>
              </div>
            </div>
            <div className="custom-card mb-3">
              <div className="info-item">
                <h4 className="info-icon"><BsTelephoneForwardFill className="me-4 icon-info" loading="lazy" /></h4>
                <div>
                  <strong className="con-title">Phone:</strong>
                  <p><a href="tel:+88 01648306577" className="con-info">+88 01648306577</a></p>
                </div>
              </div>
            </div>
            <div className="custom-card mb-3">
              <div className="info-item">
                <h4 className="info-icon"><IoLocation className="me-4 icon-info" loading="lazy" /></h4>
                <div>
                  <strong className="con-title">Address:</strong>
                  <p className="con-info"><a href="#contact" className="con-info">Hajj Camp, Airport, Dhaka, Bangladesh</a></p>
                </div>
              </div>
            </div>
          </div>
          <div className="col-md-12 col-lg-6 col-12 contact-form-col">
            <Form className="contact-form" onSubmit={handleSubmit}>
              <Form.Group className="mb-3">
                <Form.Control type="text" name="name" placeholder="Your Name" required />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Control type="email" name="email" placeholder="Your Email" required />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Control type="text" name="subject" placeholder="Subject" />
              </Form.Group>
              <Form.Group className="mb-3">
                <Form.Control as="textarea" name="message" rows={4} placeholder="Message" required />
              </Form.Group>
              <button className="send-btn contact-submit-btn mb-2" type="submit">
                <GlareHover
                  width="150px"
                  height="100%"
                  background="rgba(99, 102, 241, 0.6)"
                  borderRadius="50px"
                  borderColor="rgba(99, 102, 241, 0.6)"
                  glareColor="#ffffff"
                  className="p-2 fw-bold text-white"
                >
                  Send Message
                </GlareHover>

              </button>
            </Form>
          </div>
        </Row>
      </div>
    </section>
  );
};

export default Contact;

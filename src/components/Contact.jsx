import React, { useState, useRef } from "react";
import { Container, Button, Modal, Form } from "react-bootstrap";
import emailjs from "emailjs-com";

function Contact() {
  const [show, setShow] = useState(false);
  const form = useRef();

  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  const sendEmail = (e) => {
    e.preventDefault();
    setSending(true);

    // 🔹 Replace with your EmailJS credentials
    emailjs
      .sendForm(
        "YOUR_SERVICE_ID", // e.g. "service_abc123"
        "YOUR_TEMPLATE_ID", // e.g. "template_xyz789"
        form.current,
        "YOUR_PUBLIC_KEY" // e.g. "yourPublicKey123"
      )
      .then(
        () => {
          setSent(true);
          setSending(false);
          setTimeout(() => {
            setSent(false);
            handleClose();
          }, 2000);
        },
        (error) => {
          console.log(error.text);
          setSending(false);
        }
      );
  };

  return (
    <section
      id="contact"
      className="py-5 text-center"
      style={{ backgroundColor: "#0b0f13", color: "#e6edf3" }}
    >
      <Container data-aos="zoom-in">
        <h2 className="fw-bold mb-3">Let's build something together.</h2>
        <p className="mb-4 text-secondary">
          I'm currently open to new opportunities and collaborations. If you
          have a project in mind or just want to connect, feel free to reach out.
        </p>

        {/* 🔹 Button to open modal */}
        <Button
          variant="primary"
          onClick={handleShow}
          style={{
            padding: "10px 25px",
            fontWeight: "600",
            boxShadow: "0 0 15px rgba(90, 93, 240, 0.4)",
          }}
        >
          Get in Touch
        </Button>

        {/* 🔹 Bootstrap Modal (Centered, No Scroll Issues) */}
        <Modal
          show={show}
          onHide={handleClose}
          centered
          backdrop="static"
          keyboard={false}
          contentClassName="bg-dark text-light"
          dialogClassName="modal-dialog-centered"
        >
          <Modal.Header
            closeButton
            style={{ borderBottom: "none", backgroundColor: "#161b22" }}
          >
            <Modal.Title className="fw-semibold">Send a Message</Modal.Title>
          </Modal.Header>

          <Modal.Body style={{ backgroundColor: "#161b22" }}>
            <Form ref={form} onSubmit={sendEmail}>
              <Form.Group className="mb-3" controlId="formName">
                <Form.Control
                  type="text"
                  name="user_name"
                  placeholder="Your Name"
                  required
                  style={{
                    backgroundColor: "#2b3241",
                    border: "none",
                    color: "white",
                  }}
                />
              </Form.Group>

              <Form.Group className="mb-3" controlId="formEmail">
                <Form.Control
                  type="email"
                  name="user_email"
                  placeholder="Your Email"
                  required
                  style={{
                    backgroundColor: "#2b3241",
                    border: "none",
                    color: "white",
                  }}
                />
              </Form.Group>

              <Form.Group className="mb-4" controlId="formMessage">
                <Form.Control
                  as="textarea"
                  name="message"
                  rows={4}
                  placeholder="Your Message"
                  required
                  style={{
                    backgroundColor: "#2b3241",
                    border: "none",
                    color: "white",
                  }}
                />
              </Form.Group>

              <Button
                type="submit"
                className="w-100 py-2 fw-semibold"
                style={{
                  backgroundColor: "#5a5df0",
                  border: "none",
                  borderRadius: "6px",
                }}
                disabled={sending}
              >
                {sending
                  ? "Sending..."
                  : sent
                  ? "Message Sent ✅"
                  : "Send Message"}
              </Button>
            </Form>
          </Modal.Body>

          <Modal.Footer
            style={{
              backgroundColor: "#161b22",
              borderTop: "none",
              justifyContent: "center",
            }}
          >
            <Button
              variant="secondary"
              onClick={handleClose}
              style={{
                backgroundColor: "#2b3241",
                border: "none",
                borderRadius: "6px",
              }}
            >
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      </Container>
    </section>
  );
}

export default Contact;

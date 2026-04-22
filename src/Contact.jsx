import React, { useRef } from 'react';
import emailjs from 'emailjs-com';

function Contact() {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      'service_pk121a6',
      'template_ivn8mx5',
      e.target,
      'erktCFvBUTFgNXBVO'
    )
    .then((result) => {
        console.log(result.text);
        alert("Email sent successfully!");
    }, (error) => {
        console.log(error.text);
        alert("Failed to send email.");
    });
  };

  return (
    <div style={{ paddingLeft: '40px'}} >

    <form ref={form} onSubmit={sendEmail}>
          <input type="text" name="user_name" placeholder="Your Name" required /> <br />
          <input type="email" name="user_email" placeholder="Your Email" required /> <br />
          <textarea name="message" placeholder="Your Message" required /> <br />
          <button type="submit">Send</button>
        </form>




      <div className="project-card-first">
        <h3 className="section-title">CONTACT</h3>

        
        <div className="contact">
          <p className="icon">mukundpatil@email.com</p>
          <p className="icon">+91 9730865597</p>
          <p className="icon">Parbhani, India</p>
        </div>
      </div>
    </div>
  );
}

export default Contact;
import React, { useState } from "react";
import "./Contact.css";

function Contact() {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      const response = await fetch(
        "http://localhost/CivicConnect/backend/save_contact.php",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: name,
            email: email,
            message: message,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {

        alert("Message sent successfully!");

        setName("");
        setEmail("");
        setMessage("");

      } else {

        alert(data.message || "Message could not be sent");

      }

    } catch (error) {

      console.log("Server connection failed:", error);
      alert("Server connection failed");

    }
  };

  return (
    <div className="contact-page">

      {/* Contact Hero */}

      <section className="contact-hero">

        <h1>Contact CivicConnect</h1>

        <p>
          Have a question, suggestion or feedback?
          We'd love to hear from you.
        </p>

      </section>


      {/* Contact Content */}

      <section className="contact-content">

        {/* Contact Information */}

        <div className="contact-info">

          <h2>Get in Touch</h2>

          <p>
            If you have any questions or suggestions
            about CivicConnect, feel free to contact us.
          </p>


          <div className="contact-item">

            <div className="contact-icon">
              📧
            </div>

            <div>
              <h3>Email</h3>
              <p>support@civicconnect.com</p>
            </div>

          </div>


          <div className="contact-item">

            <div className="contact-icon">
              📞
            </div>

            <div>
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>

          </div>


          <div className="contact-item">

            <div className="contact-icon">
              📍
            </div>

            <div>
              <h3>Location</h3>
              <p>India</p>
            </div>

          </div>

        </div>


        {/* Contact Form */}

        <div className="contact-form">

          <h2>Send Us a Message</h2>

          <form onSubmit={handleSubmit}>

            <div className="form-group">

              <label>Name</label>

              <input
                type="text"
                placeholder="Enter your name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

            </div>


            <div className="form-group">

              <label>Email</label>

              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

            </div>


            <div className="form-group">

              <label>Message</label>

              <textarea
                rows="5"
                placeholder="Write your message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
              ></textarea>

            </div>


            <button type="submit">
              Send Message
            </button>

          </form>

        </div>

      </section>

    </div>
  );
}

export default Contact;
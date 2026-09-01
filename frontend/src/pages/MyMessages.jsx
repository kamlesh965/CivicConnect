import React, { useEffect, useState } from "react";
import "./MyMessages.css";

function MyMessages({ userEmail }) {

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);


  const loadMyMessages = async () => {

    try {

      const response = await fetch(
        "http://localhost/CivicConnect/backend/get_user_messages.php?email=" +
          encodeURIComponent(userEmail)
      );

      const data = await response.json();

      if (data.success) {

        setMessages(data.messages);

      } else {

        console.log(
          "Failed to load messages:",
          data.message
        );

      }

    } catch (error) {

      console.log(
        "Server connection failed:",
        error
      );

    } finally {

      setLoading(false);

    }

  };


  useEffect(() => {

    if (userEmail) {
      loadMyMessages();
    }

  }, [userEmail]);


  return (

    <div className="my-messages-page">

      <div className="my-messages-container">

        <h1>
          My Messages
        </h1>

        <p className="messages-subtitle">
          View your messages sent to CivicConnect
        </p>


        {loading ? (

          <p className="message-info">
            Loading messages...
          </p>

        ) : messages.length === 0 ? (

          <p className="message-info">
            You have not sent any messages yet.
          </p>

        ) : (

          <div className="messages-list">

            {messages.map((message) => (

              <div
                className="message-card"
                key={message.id}
              >

                <div className="message-header">

                  <h3>
                    Your Message
                  </h3>


                  {message.read ? (

                    <span className="read-status">
                      ✓ Read by Admin
                    </span>

                  ) : (

                    <span className="unread-status">
                      ● Unread
                    </span>

                  )}

                </div>


                <p className="message-text">
                  {message.message}
                </p>


                <div className="message-details">

                  <span>
                    Email: {message.email}
                  </span>

                  <span>
                    Date: {message.date}
                  </span>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </div>

  );

}

export default MyMessages;
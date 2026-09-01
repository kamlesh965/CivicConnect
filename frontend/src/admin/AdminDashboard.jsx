import React, { useEffect, useState } from "react";
import "./AdminDashboard.css";

function AdminDashboard({ onLogout, setPage }) {

  const [reports, setReports] = useState([]);
  const [messages, setMessages] = useState([]);

  const [loading, setLoading] = useState(true);
  const [messagesLoading, setMessagesLoading] = useState(true);

  const [activeView, setActiveView] = useState("dashboard");
  const [search, setSearch] = useState("");


  // =========================
  // LOAD REPORTS
  // =========================

  const loadReports = async () => {

    try {

      const response = await fetch(
        "http://localhost/CivicConnect/backend/get_reports.php"
      );

      const data = await response.json();

      if (data.success) {
        setReports(data.reports);
      }

    } catch (error) {

      console.log(
        "Reports connection failed:",
        error
      );

    } finally {

      setLoading(false);

    }

  };


  // =========================
  // LOAD CONTACT MESSAGES
  // =========================

  const loadMessages = async () => {

    try {

      const response = await fetch(
        "http://localhost/CivicConnect/backend/get_contacts.php"
      );

      const data = await response.json();

      if (data.success) {
        setMessages(data.messages);
      }

    } catch (error) {

      console.log(
        "Messages connection failed:",
        error
      );

    } finally {

      setMessagesLoading(false);

    }

  };


  useEffect(() => {

    loadReports();
    loadMessages();

  }, []);


  // =========================
  // UPDATE REPORT STATUS
  // =========================

  const updateStatus = async (id, status) => {

    try {

      const formData = new URLSearchParams();

      formData.append("id", id);
      formData.append("status", status);

      const response = await fetch(
        "http://localhost/CivicConnect/backend/update_report_status.php",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/x-www-form-urlencoded",
          },
          body: formData.toString(),
        }
      );

      const data = await response.json();

      if (data.success) {

        setReports((previousReports) =>
          previousReports.map((report) =>
            report.id === id
              ? {
                  ...report,
                  status: status,
                }
              : report
          )
        );

      } else {

        alert(
          data.message ||
          "Status update failed"
        );

      }

    } catch (error) {

      console.log(error);

      alert(
        "Server connection failed"
      );

    }

  };


  // =========================
  // DELETE REPORT
  // =========================

  const deleteReport = async (id) => {

    const confirmDelete =
      window.confirm(
        "Are you sure you want to delete this report?"
      );

    if (!confirmDelete) {
      return;
    }

    try {

      const formData =
        new URLSearchParams();

      formData.append("id", id);

      const response = await fetch(
        "http://localhost/CivicConnect/backend/delete_report.php",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/x-www-form-urlencoded",
          },
          body: formData.toString(),
        }
      );

      const data =
        await response.json();

      if (data.success) {

        setReports((previousReports) =>
          previousReports.filter(
            (report) =>
              report.id !== id
          )
        );

      } else {

        alert(
          data.message ||
          "Delete failed"
        );

      }

    } catch (error) {

      console.log(error);

      alert(
        "Server connection failed"
      );

    }

  };


  // =========================
  // MARK MESSAGE AS READ
  // =========================

  const markMessageAsRead = async (id) => {

    try {

      const response = await fetch(
        "http://localhost/CivicConnect/backend/mark_message_read.php",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify({
            id: id,
          }),
        }
      );

      const data =
        await response.json();

      if (data.success) {

        setMessages(
          (previousMessages) =>
            previousMessages.map(
              (message) =>
                message.id === id
                  ? {
                      ...message,
                      read: true,
                    }
                  : message
            )
        );

      } else {

        alert(
          data.message ||
          "Could not mark message as read"
        );

      }

    } catch (error) {

      console.log(error);

      alert(
        "Server connection failed"
      );

    }

  };


  // =========================
  // COUNTS
  // =========================

  const totalReports =
    reports.length;

  const pendingReports =
    reports.filter(
      (report) =>
        report.status?.toLowerCase() ===
        "pending"
    ).length;

  const inProgressReports =
    reports.filter(
      (report) =>
        report.status?.toLowerCase() ===
        "in progress"
    ).length;

  const resolvedReports =
    reports.filter(
      (report) =>
        report.status?.toLowerCase() ===
        "resolved"
    ).length;

  const unreadMessages =
    messages.filter(
      (message) =>
        !message.read
    ).length;


  // =========================
  // FILTER REPORTS
  // =========================
const getFilteredReports = () => {

  let result = [...reports];

  // =========================
  // STATUS FILTER
  // =========================

  if (activeView === "pending") {

    result = result.filter(
      (report) =>
        (report.status || "")
          .toLowerCase() === "pending"
    );

  }

  if (activeView === "progress") {

    result = result.filter(
      (report) =>
        (report.status || "")
          .toLowerCase() === "in progress"
    );

  }

  if (activeView === "resolved") {

    result = result.filter(
      (report) =>
        (report.status || "")
          .toLowerCase() === "resolved"
    );

  }


  // =========================
  // SEARCH FILTER
  // =========================

  if (search.trim() !== "") {

    const value = search
      .trim()
      .toLowerCase();

    result = result.filter((report) => {

      return (
        (report.title || "")
          .toLowerCase()
          .includes(value) ||

        (report.category || "")
          .toLowerCase()
          .includes(value) ||

        (report.description || "")
          .toLowerCase()
          .includes(value) ||

        (report.location || "")
          .toLowerCase()
          .includes(value) ||

        (report.status || "")
          .toLowerCase()
          .includes(value)
      );

    });

  }


  return result;

};


  const filteredReports =
    getFilteredReports();


  // =========================
  // NAVIGATION
  // =========================

  const changeView = (view) => {

    setActiveView(view);

    setSearch("");

  };

  const goToHome = () => {
  setPage("home");
};


  // =========================
  // DASHBOARD
  // =========================
const dashboardReports =
  [...reports]
    .filter((report) => {

      if (search.trim() === "") {
        return true;
      }

      const value = search
        .trim()
        .toLowerCase();

      return (
        (report.title || "")
          .toLowerCase()
          .includes(value) ||

        (report.category || "")
          .toLowerCase()
          .includes(value) ||

        (report.description || "")
          .toLowerCase()
          .includes(value) ||

        (report.location || "")
          .toLowerCase()
          .includes(value) ||

        (report.status || "")
          .toLowerCase()
          .includes(value)
      );

    })
    .sort((a, b) =>
      (b.id || "").localeCompare(a.id || "")
    )
    .slice(0, 5);


  return (

    <div className="admin-layout">


      {/* =================================
          SIDEBAR
          ================================= */}

      <aside className="admin-sidebar">


        {/* LOGO */}

        <div className="admin-logo">

          <div className="logo-icon">
            CC
          </div>

          <div>
            <h2>
              CivicConnect
            </h2>

            <span>
              Admin Panel
            </span>
          </div>

        </div>


        {/* PROFILE */}

        <div className="admin-profile">

          <div className="profile-avatar">
            A
          </div>

          <div>

            <h3>
              Administrator
            </h3>

            <p>
              System Admin
            </p>

          </div>

        </div>


        {/* MENU */}

        <div className="sidebar-menu">

          <p className="menu-title">
            MAIN MENU
          </p>
          <button
  className="sidebar-btn"
  onClick={goToHome}
>
  <span>⌂</span>
  Home
</button>


          <button
            className={
              activeView === "dashboard"
                ? "sidebar-btn active"
                : "sidebar-btn"
            }
            onClick={() =>
              changeView("dashboard")
            }
          >
            <span>⌂</span>
            Dashboard
          </button>


          <button
            className={
              activeView === "all"
                ? "sidebar-btn active"
                : "sidebar-btn"
            }
            onClick={() =>
              changeView("all")
            }
          >
            <span>▣</span>
            All Reports

            <b>
              {totalReports}
            </b>

          </button>


          <button
            className={
              activeView === "pending"
                ? "sidebar-btn active"
                : "sidebar-btn"
            }
            onClick={() =>
              changeView("pending")
            }
          >
            <span>◷</span>
            Pending

            <b>
              {pendingReports}
            </b>

          </button>


          <button
            className={
              activeView === "progress"
                ? "sidebar-btn active"
                : "sidebar-btn"
            }
            onClick={() =>
              changeView("progress")
            }
          >
            <span>↻</span>
            In Progress

            <b>
              {inProgressReports}
            </b>

          </button>


          <button
            className={
              activeView === "resolved"
                ? "sidebar-btn active"
                : "sidebar-btn"
            }
            onClick={() =>
              changeView("resolved")
            }
          >
            <span>✓</span>
            Resolved

            <b>
              {resolvedReports}
            </b>

          </button>


          <p className="menu-title second">
            COMMUNICATION
          </p>


          <button
            className={
              activeView === "messages"
                ? "sidebar-btn active"
                : "sidebar-btn"
            }
            onClick={() =>
              changeView("messages")
            }
          >
            <span>✉</span>
            Messages

            {unreadMessages > 0 && (

              <b className="notification-count">
                {unreadMessages}
              </b>

            )}

          </button>


          <button
            className={
              activeView === "profile"
                ? "sidebar-btn active"
                : "sidebar-btn"
            }
            onClick={() =>
              changeView("profile")
            }
          >
            <span>◉</span>
            Profile
          </button>


          <button
            className={
              activeView === "settings"
                ? "sidebar-btn active"
                : "sidebar-btn"
            }
            onClick={() =>
              changeView("settings")
            }
          >
            <span>⚙</span>
            Settings
          </button>

        </div>


        {/* LOGOUT */}

        <div className="sidebar-bottom">

          <button
            className="logout-sidebar-btn"
            onClick={onLogout}
          >

            <span>
              ⇥
            </span>

            Logout

          </button>

        </div>

      </aside>


      {/* =================================
          MAIN CONTENT
          ================================= */}

      <main className="admin-main">


        {/* TOPBAR */}

        <header className="admin-topbar">

          <div>

            <p className="welcome-small">
              Welcome back
            </p>

            <h1>
              {activeView === "dashboard"
                ? "Admin Dashboard"
                : activeView === "messages"
                ? "Contact Messages"
                : activeView === "profile"
                ? "Admin Profile"
                : activeView === "settings"
                ? "Settings"
                : activeView === "all"
                ? "All Reports"
                : activeView === "pending"
                ? "Pending Reports"
                : activeView === "progress"
                ? "In Progress Reports"
                : "Resolved Reports"}
            </h1>

          </div>


          <div className="topbar-right">

            <div className="topbar-search">

              <span>
                ⌕
              </span>

              <input
                type="text"
                placeholder="Search reports..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

            </div>


            <div className="admin-mini-avatar">
              A
            </div>

          </div>

        </header>


        {/* =================================
            DASHBOARD
            ================================= */}

        {activeView === "dashboard" && (

          <>

            <div className="dashboard-welcome">

              <div>

                <h2>
                  Good to see you, Admin 👋
                </h2>

                <p>
                  Here's what's happening with
                  CivicConnect today.
                </p>

              </div>

            </div>


            {/* STAT CARDS */}

            <div className="stat-grid">


              <div
                className="stat-card blue"
                onClick={() =>
                  changeView("all")
                }
              >

                <div className="stat-icon">
                  ▣
                </div>

                <div>

                  <p>
                    Total Reports
                  </p>

                  <h2>
                    {loading
                      ? "..."
                      : totalReports}
                  </h2>

                  <span>
                    All submitted reports
                  </span>

                </div>

              </div>


              <div
                className="stat-card orange"
                onClick={() =>
                  changeView("pending")
                }
              >

                <div className="stat-icon">
                  ◷
                </div>

                <div>

                  <p>
                    Pending Reports
                  </p>

                  <h2>
                    {loading
                      ? "..."
                      : pendingReports}
                  </h2>

                  <span>
                    Waiting for action
                  </span>

                </div>

              </div>


              <div
                className="stat-card purple"
                onClick={() =>
                  changeView("progress")
                }
              >

                <div className="stat-icon">
                  ↻
                </div>

                <div>

                  <p>
                    In Progress
                  </p>

                  <h2>
                    {loading
                      ? "..."
                      : inProgressReports}
                  </h2>

                  <span>
                    Currently processing
                  </span>

                </div>

              </div>


              <div
                className="stat-card green"
                onClick={() =>
                  changeView("resolved")
                }
              >

                <div className="stat-icon">
                  ✓
                </div>

                <div>

                  <p>
                    Resolved
                  </p>

                  <h2>
                    {loading
                      ? "..."
                      : resolvedReports}
                  </h2>

                  <span>
                    Successfully solved
                  </span>

                </div>

              </div>

            </div>


            {/* RECENT REPORTS */}

            <section className="panel">

              <div className="panel-header">

                <div>

                  <h2>
                    Recent Reports
                  </h2>

                  <p>
                    Latest citizen submissions
                  </p>

                </div>

                <button
                  className="view-all-btn"
                  onClick={() =>
                    changeView("all")
                  }
                >
                  View All →
                </button>

              </div>


              <div className="table-wrapper">

                {loading ? (

                  <p className="empty-state">
                    Loading reports...
                  </p>

                ) : dashboardReports.length === 0 ? (

                  <p className="empty-state">
                    No reports found.
                  </p>

                ) : (

                  <table>

                    <thead>

                      <tr>
                        <th>Issue</th>
                        <th>Category</th>
                        <th>Location</th>
                        <th>Status</th>
                        <th>Date</th>
                      </tr>

                    </thead>

                    <tbody>

                      {dashboardReports.map(
                        (report) => (

                          <tr
                            key={report.id}
                          >

                            <td>
                              <strong>
                                {report.title}
                              </strong>
                            </td>

                            <td>
                              {report.category}
                            </td>

                            <td>
                              {report.location}
                            </td>

                            <td>

                              <span
                                className={
                                  "status-badge " +
                                  (
                                    report.status
                                      ?.toLowerCase()
                                      .replace(
                                        " ",
                                        "-"
                                      ) ||
                                    "pending"
                                  )
                                }
                              >
                                {report.status ||
                                  "Pending"}
                              </span>

                            </td>

                            <td>
                              {report.date}
                            </td>

                          </tr>

                        )
                      )}

                    </tbody>

                  </table>

                )}

              </div>

            </section>


            {/* QUICK MESSAGE PANEL */}

            <section className="bottom-grid">

              <div className="small-panel">

                <div className="panel-header">

                  <div>

                    <h2>
                      Contact Messages
                    </h2>

                    <p>
                      Messages from citizens
                    </p>

                  </div>

                  <button
                    className="view-all-btn"
                    onClick={() =>
                      changeView("messages")
                    }
                  >
                    View →
                  </button>

                </div>


                <div className="message-summary">

                  <div className="big-message-icon">
                    ✉
                  </div>

                  <div>

                    <h3>
                      {messages.length}
                    </h3>

                    <p>
                      Total Messages
                    </p>

                  </div>

                  <div className="unread-box">

                    <strong>
                      {unreadMessages}
                    </strong>

                    <span>
                      Unread
                    </span>

                  </div>

                </div>

              </div>


              <div className="small-panel">

                <div className="panel-header">

                  <div>

                    <h2>
                      System Overview
                    </h2>

                    <p>
                      CivicConnect statistics
                    </p>

                  </div>

                </div>


                <div className="overview-list">

                  <div>
                    <span>
                      Total Reports
                    </span>
                    <strong>
                      {totalReports}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Pending
                    </span>
                    <strong>
                      {pendingReports}
                    </strong>
                  </div>

                  <div>
                    <span>
                      In Progress
                    </span>
                    <strong>
                      {inProgressReports}
                    </strong>
                  </div>

                  <div>
                    <span>
                      Resolved
                    </span>
                    <strong>
                      {resolvedReports}
                    </strong>
                  </div>

                </div>

              </div>

            </section>

          </>

        )}


        {/* =================================
            REPORTS
            ================================= */}

        {[
          "all",
          "pending",
          "progress",
          "resolved"
        ].includes(activeView) && (

          <section className="panel page-panel">

            <div className="panel-header">

              <div>

                <h2>
                  {activeView === "all"
                    ? "All Submitted Reports"
                    : activeView === "pending"
                    ? "Pending Reports"
                    : activeView === "progress"
                    ? "In Progress Reports"
                    : "Resolved Reports"}
                </h2>

                <p>
                  Manage citizen reports
                  and update their status.
                </p>

              </div>

              <span className="result-count">
                {filteredReports.length} Reports
              </span>

            </div>


            <div className="table-wrapper">

              {loading ? (

                <p className="empty-state">
                  Loading reports...
                </p>

              ) : filteredReports.length === 0 ? (

                <p className="empty-state">
                  No reports found.
                </p>

              ) : (

                <table>

                  <thead>

                    <tr>
                      <th>Title</th>
                      <th>Category</th>
                      <th>Description</th>
                      <th>Location</th>
                      <th>Status</th>
                      <th>Date</th>
                      <th>Action</th>
                    </tr>

                  </thead>

                  <tbody>

                    {filteredReports.map(
                      (report) => (

                        <tr
                          key={report.id}
                        >

                          <td>
                            <strong>
                              {report.title}
                            </strong>
                          </td>

                          <td>
                            {report.category}
                          </td>

                          <td className="description-cell">
                            {report.description}
                          </td>

                          <td>
                            {report.location}
                          </td>

                          <td>

                            <select
                              className="status-select-new"
                              value={
                                report.status ||
                                "Pending"
                              }
                              onChange={(e) =>
                                updateStatus(
                                  report.id,
                                  e.target.value
                                )
                              }
                            >

                              <option value="Pending">
                                Pending
                              </option>

                              <option value="In Progress">
                                In Progress
                              </option>

                              <option value="Resolved">
                                Resolved
                              </option>

                            </select>

                          </td>

                          <td>
                            {report.date}
                          </td>

                          <td>

                            <button
                              className="delete-new-btn"
                              onClick={() =>
                                deleteReport(
                                  report.id
                                )
                              }
                            >
                              Delete
                            </button>

                          </td>

                        </tr>

                      )
                    )}

                  </tbody>

                </table>

              )}

            </div>

          </section>

        )}


        {/* =================================
            CONTACT MESSAGES
            ================================= */}

        {activeView === "messages" && (

          <section className="panel page-panel">

            <div className="panel-header">

              <div>

                <h2>
                  Contact Messages
                </h2>

                <p>
                  Messages sent by CivicConnect
                  users.
                </p>

              </div>

              <span className="result-count">
                {messages.length} Messages
              </span>

            </div>


            <div className="table-wrapper">

              {messagesLoading ? (

                <p className="empty-state">
                  Loading messages...
                </p>

              ) : messages.length === 0 ? (

                <p className="empty-state">
                  No contact messages found.
                </p>

              ) : (

                <table>

                  <thead>

                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Message</th>
                      <th>Date</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>

                  </thead>

                  <tbody>

                    {messages.map(
                      (message) => (

                        <tr
                          key={message.id}
                        >

                          <td>
                            <strong>
                              {message.name}
                            </strong>
                          </td>

                          <td>
                            {message.email}
                          </td>

                          <td className="description-cell">
                            {message.message}
                          </td>

                          <td>
                            {message.date}
                          </td>

                          <td>

                            {message.read ? (

                              <span className="read-status">
                                ✓ Read
                              </span>

                            ) : (

                              <span className="unread-status">
                                ● Unread
                              </span>

                            )}

                          </td>

                          <td>

                            {!message.read ? (

                              <button
                                className="read-btn"
                                onClick={() =>
                                  markMessageAsRead(
                                    message.id
                                  )
                                }
                              >
                                Mark as Read
                              </button>

                            ) : (

                              <span className="already-read">
                                Already Read
                              </span>

                            )}

                          </td>

                        </tr>

                      )
                    )}

                  </tbody>

                </table>

              )}

            </div>

          </section>

        )}


        {/* =================================
            PROFILE
            ================================= */}

        {activeView === "profile" && (

          <section className="profile-page">

            <div className="profile-large-card">

              <div className="profile-large-avatar">
                A
              </div>

              <h2>
                Administrator
              </h2>

              <p>
                CivicConnect System Administrator
              </p>

              <div className="profile-info-grid">

                <div>
                  <span>
                    Role
                  </span>
                  <strong>
                    Administrator
                  </strong>
                </div>

                <div>
                  <span>
                    Access
                  </span>
                  <strong>
                    Full Access
                  </strong>
                </div>

                <div>
                  <span>
                    Platform
                  </span>
                  <strong>
                    CivicConnect
                  </strong>
                </div>

                <div>
                  <span>
                    Status
                  </span>
                  <strong className="online">
                    ● Online
                  </strong>
                </div>

              </div>

            </div>

          </section>

        )}


        {/* =================================
            SETTINGS
            ================================= */}

        {activeView === "settings" && (

          <section className="profile-page">

            <div className="settings-card">

              <h2>
                Dashboard Settings
              </h2>

              <p>
                Manage your CivicConnect
                administration preferences.
              </p>


              <div className="setting-row">

                <div>
                  <strong>
                    Email Notifications
                  </strong>

                  <span>
                    Receive notifications for
                    new contact messages.
                  </span>
                </div>

                <div className="toggle on">
                  ON
                </div>

              </div>


              <div className="setting-row">

                <div>
                  <strong>
                    Report Monitoring
                  </strong>

                  <span>
                    Monitor citizen reports
                    from the dashboard.
                  </span>

                </div>

                <div className="toggle on">
                  ON
                </div>

              </div>


              <div className="setting-row">

                <div>

                  <strong>
                    System Status
                  </strong>

                  <span>
                    MongoDB and backend
                    connected.
                  </span>

                </div>

                <div className="system-online">
                  ● Active
                </div>

              </div>

            </div>

          </section>

        )}

      </main>

    </div>

  );

}

export default AdminDashboard;
import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

// Import Google Font Poppins via CSS in JS or you can add to your index.html
const styleSheet = `
  @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@300;500;700&display=swap');
  body {
    font-family: 'Poppins', sans-serif;
    background-color: #f8f9fa;
  }
  .navbar-brand {
    font-weight: 700;
    font-size: 1.75rem;
  }
  .nav-link {
    font-weight: 500;
    transition: color 0.3s ease;
  }
  .nav-link:hover {
    color: #28a745 !important;
  }
  header {
    background-image: url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1470&q=80');
    background-size: cover;
    background-position: center;
    color: white;
    min-height: 70vh;
    display: flex;
    align-items: center;
    text-shadow: 1px 1px 6px rgba(0,0,0,0.7);
  }
  .btn-custom {
    background: #28a745;
    border: none;
    font-weight: 600;
  }
  .btn-custom:hover, .btn-custom:focus {
    background: #218838;
  }
  .card-about {
    box-shadow: 0 4px 15px rgba(0,0,0,0.1);
    border: none;
    border-radius: 12px;
  }
  footer {
    background-color: #28a745;
  }
`;

function App() {
  return (
    <>
      <style>{styleSheet}</style>
      <Navbar />
      <Home />
      <AboutUs />
      <VolunteerForm />
      <Footer />
    </>
  );
}

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        <a className="navbar-brand" href="#home">HelpingHands NGO</a>
        <button className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto fs-5">
            <li className="nav-item"><a className="nav-link" href="#home">Home</a></li>
            <li className="nav-item"><a className="nav-link" href="#aboutus">About Us</a></li>
            <li className="nav-item"><a className="nav-link" href="#volunteer">Volunteer</a></li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

function Home() {
  return (
    <header id="home" className="text-center">
      <div className="container">
        <h1 className="display-3 fw-bold mb-3">Welcome to HelpingHands</h1>
        <p className="lead mb-4 fs-4">
          Dedicated to making the world a better place through community service and outreach.
        </p>
        <a href="#volunteer" className="btn btn-custom btn-lg px-5">
          Join as a Volunteer
        </a>
      </div>
    </header>
  );
}

function AboutUs() {
  return (
    <section id="aboutus" className="py-5">
      <div className="container">
        <h2 className="mb-5 text-center fw-bold">About Us</h2>
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card card-about p-4">
              <p className="fs-5">
                HelpingHands NGO is a non-profit organization focused on upliftment and development of underprivileged communities.
                We work across education, healthcare, environmental sustainability, and disaster relief, empowering individuals and fostering positive changes.
              </p>
              <p className="fs-5">
                Our mission is to support communities through resources, training, and compassionate outreach.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function VolunteerForm() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for volunteering! We will reach out to you soon.");
    e.target.reset();
  };

  return (
    <section id="volunteer" className="py-5 bg-white">
      <div className="container">
        <h2 className="mb-5 text-center fw-bold">Volunteer Form</h2>
        <form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: "600px" }}>
          <div className="mb-4">
            <label htmlFor="name" className="form-label fw-semibold">Full Name*</label>
            <input type="text" className="form-control form-control-lg" id="name" name="name" required />
          </div>
          <div className="mb-4">
            <label htmlFor="email" className="form-label fw-semibold">Email address*</label>
            <input type="email" className="form-control form-control-lg" id="email" name="email" required />
          </div>
          <div className="mb-4">
            <label htmlFor="phone" className="form-label fw-semibold">Phone Number</label>
            <input type="tel" className="form-control form-control-lg" id="phone" name="phone" />
          </div>
          <div className="mb-4">
            <label htmlFor="interest" className="form-label fw-semibold">Interested Area</label>
            <select className="form-select form-select-lg" id="interest" name="interest">
              <option>Education</option>
              <option>Healthcare</option>
              <option>Environmental Sustainability</option>
              <option>Disaster Relief</option>
              <option>Others</option>
            </select>
          </div>
          <div className="mb-4">
            <label htmlFor="message" className="form-label fw-semibold">Additional Message</label>
            <textarea className="form-control form-control-lg" id="message" rows="4" name="message"></textarea>
          </div>
          <button type="submit" className="btn btn-custom btn-lg w-100">
            Submit
          </button>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-success text-white py-4 mt-5">
      <div className="container text-center">
        &copy; {new Date().getFullYear()} HelpingHands NGO. All rights reserved.
      </div>
    </footer>
  );
}

export default App;

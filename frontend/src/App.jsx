
import "./App.css";

function App() {
  return (
    <div className="app">
      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">Hirely<span>.</span></h2>

        <div className="nav-links">
          <a href="#jobs">Find Jobs</a>
          <a href="#companies">Companies</a>
          <a href="#about">About</a>
        </div>

        <div className="nav-buttons">
          <button className="login-btn">Login</button>
          <button className="signup-btn">Sign Up</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <p className="tagline">YOUR CAREER STARTS HERE</p>

          <h1>
            Find your <span>dream job</span> today.
          </h1>

          <p className="description">
            Discover thousands of job opportunities and connect
            with companies that match your skills and ambitions.
          </p>

          <div className="search-box">
            <input
              type="text"
              placeholder="Job title or keyword"
            />
            <input
              type="text"
              placeholder="Location"
            />
            <button>Search Jobs</button>
          </div>

          <p className="popular">
            Popular: React Developer, UI Designer, Backend Developer
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats" id="jobs">
        <div>
          <h2>10K+</h2>
          <p>Active Jobs</p>
        </div>

        <div>
          <h2>5K+</h2>
          <p>Companies</p>
        </div>

        <div>
          <h2>20K+</h2>
          <p>Job Seekers</p>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <h2>Hirely<span>.</span></h2>
        <p>Connecting talent with opportunity.</p>
      </footer>
    </div>
  );
}

export default App;

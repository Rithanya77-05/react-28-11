
import './App.css'

function App() {
  return (
    <div className="home-page">

      {/* Navigation bar */}
      <nav className="navbar">
        <h2 className="logo">MyWebsite</h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Home section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="welcome">WELCOME TO MY WEBSITE</p>

          <h1>
            Hello, World!
            <br />
            <span>Welcome Home</span>
          </h1>

          <p className="description">
            This is my first React webpage.
            I am learning to build beautiful websites
            using React and CSS.
          </p>

          <button className="home-button">
            Get Started
          </button>
        </div>
      </section>

      {/* About section */}
      <section className="about" id="about">
        <h2>About This Page</h2>
        <p>
          A simple webpage created with React,
          colorful styles, and basic components.
        </p>
      </section>

      {/* Footer */}
      <footer id="contact">
        <p>Made with ❤️ using React</p>
      </footer>

    </div>
  )
}

export default App

function Hero({name, title}) {
    return (
      <section id="home" className="hero">
        <div className="hero-text">
          <h1>Hi, I&apos;m {name}</h1>
          <h2>{title}</h2>
          <p>
            I build modern, responsive web applications using React and the
            latest frontend technologies.
          </p>
          <button className="primary-btn">View My Work</button>
        </div>
      </section>
    );
  }
  
  export default Hero;
  
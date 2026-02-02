function Hero() {
  return (
    <section className="hero-section py-5">
      <div className="container">
        <div className="row align-items-center">

          <div className="col-md-7">
            <h1 className="fw-bold">Hi, I’m Bishal</h1>
            <p className="text-muted mt-3">
              Full Stack MERN Developer building real-world apps with clean UI
              and solid backend logic.
            </p>
          </div>

          <div className="col-md-5 text-center">
            <img
              src="/profile.jpg"
              alt="Bishal"
              className="profile-pic"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;

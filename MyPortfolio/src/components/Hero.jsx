function Hero() {
  return (
    <section className="py-5">
      <div className="container">
        <div className="row align-items-center">
          
          {/* TEXT */}
          <div className="col-md-7">
            <h1 className="fw-bold">
              Hi, I’m Bishal 👋
            </h1>
            <p className="text-muted mt-3">
              Full Stack Developer (MERN) passionate about building real-world
              applications like ShopLunch with bidding systems.
            </p>
          </div>

          {/* PROFILE PHOTO */}
          <div className="col-md-5 text-center">
            <img
              src="/profile.jpg"
              alt="Bishal Profile"
              className="profile-pic"
            />
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;

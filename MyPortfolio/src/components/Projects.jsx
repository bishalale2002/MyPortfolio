function Projects() {
  const projects = [
    {
      title: "ShopLunch (Bidding System)",
      description:
        "Full-stack MERN application with real-time bidding, authentication, admin panel, and order management.",
      image: "/project1.JPG",
      tech: ["React", "Node.js", "MongoDB", "Express"],
      github: "https://github.com/yourusername/shoplunch",
      live: "https://shoplunch.vercel.app",
    },
    {
      title: "Green Plant",
      description:
        "Modern eco-friendly plant e-commerce website with clean UI and responsive design.",
      image: "/project2.JPG",
      tech: ["React", "Bootstrap"],
      github: "https://github.com/yourusername/green-plant",
      live: "https://greenplant.vercel.app",
    },
  ];

  return (
    <section id="projects" className="py-5 bg-white">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Projects</h2>
          <p className="text-muted">Some things I’ve built recently</p>
        </div>

        <div className="row g-4">
          {projects.map((project, index) => (
            <div className="col-md-6 col-lg-4" key={index}>
              <div className="card h-100 shadow-sm border-0">

                {/* IMAGE */}
                <img
                  src={project.image}
                  alt={project.title}
                  className="card-img-top"
                  style={{
                    height: "200px",
                    objectFit: "cover",
                  }}
                />

                <div className="card-body d-flex flex-column">
                  <h5 className="fw-semibold">{project.title}</h5>
                  <p className="text-muted small flex-grow-1">
                    {project.description}
                  </p>

                  <div className="d-flex flex-wrap gap-2 mb-3">
                    {project.tech.map((t, i) => (
                      <span
                        key={i}
                        className="badge rounded-pill bg-light text-dark border"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="d-flex gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-outline-dark btn-sm w-50"
                    >
                      GitHub
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-primary btn-sm w-50"
                    >
                      Live
                    </a>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;

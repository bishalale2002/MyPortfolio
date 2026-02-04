function Projects() {
  const projects = [
    {
      title: "ShopLunch (Bidding System)",
      desc: "MERN app with real-time bidding, authentication, admin panel, and order management. This project demonstrates a comprehensive full-stack application with advanced features.", // Slightly longer description for testing layout
      image: "/project1.JPG",
      featured: true, // This will now just apply a visual style, not change column width
      github: "https://github.com/bishalale2002/shoplunch",
      live: "https://shoplunch.vercel.app",
    },
    {
      title: "Green Plant",
      desc: "Eco-friendly plant e-commerce site with clean UI and responsive design.",
      image: "/project2.JPG",
      featured: false,
      github: "https://github.com/bishalale2002/Green-Plant-Store.git",
      live: "https://greenplant.vercel.app",
    },
    // {
    //   title: "Another Project Idea",
    //   desc: "A description for another project, ensuring that the text content varies slightly to test equal height.",
    //   image: "https://via.placeholder.com/400x180", // Placeholder image
    //   featured: false,
    //   github: "#",
    //   live: "#",
    // },
    // {
    //   title: "Yet Another Project",
    //   desc: "This project explores new technologies and design patterns, focusing on user experience.",
    //   image: "https://via.placeholder.com/400x180", // Placeholder image
    //   featured: true, // Another featured project
    //   github: "#",
    //   live: "#",
    // },
    // {
    //   title: "Fifth Project Example",
    //   desc: "A small utility application built with modern JavaScript frameworks.",
    //   image: "https://via.placeholder.com/400x180", // Placeholder image
    //   featured: false,
    //   github: "#",
    //   live: "#",
    // },
    // Add more projects here
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="container">
        <h2 className="fw-bold text-center mb-5">Projects</h2>

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4 d-flex align-items-stretch"> {/* Modified row classes */}
          {projects.map((p, i) => (
            <div
              key={i}
              className="col d-flex h-100" // Simplified column class
            >
              <div className={`project-card ${p.featured ? "featured" : ""}`}>
                
                <img
                  src={p.image}
                  alt={p.title}
                  className="project-img"
                />

                <div className="p-4 d-flex flex-column">
                  {p.featured && (
                    <span className="badge bg-warning text-dark mb-2">
                      ⭐ Featured Project
                    </span>
                  )}

                  <h5 className="fw-semibold">{p.title}</h5>
                  <p className="text-muted small flex-grow-1">{p.desc}</p>

                  <div className="d-flex gap-3 mt-auto">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-sm btn-outline-dark"
                    >
                      GitHub
                    </a>
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-sm btn-primary"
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
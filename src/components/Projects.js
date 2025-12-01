const Projects = () => {
  const projectList = [
    { title: "StopWatch", desc: "Works smoothly on mobile, tablet, and desktop layouts." },
    { title: "TaskList", desc: "Newly added tasks appear instantly using React state updates." }
  ];

  return (
    <section>
      <h2>Projects</h2>
      {projectList.map((project, i) => (
        <div key={i} className="card">
          <h3>{project.title}</h3>
          <p>{project.desc}</p>
        </div>
      ))}
    </section>
  );
};
export default Projects;

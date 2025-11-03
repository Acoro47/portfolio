import Card, { CardBody } from "./components/Card";
import List from "./components/List";
import Title from "./components/Title";

function App() {
  const proyectos1 = [
    {
      titulo: "Control horas web",
      descripcion: "Proyecto para llevar un control de las horas",
      link: "https://github.com/Acoro47/ControlApp",
      tecnologias: ["Java", "SpringBoot"],
    },
    {
      titulo: "Control horas mobile",
      descripcion: "Proyecto para llevar un control de las horas",
      link: "https://github.com/Acoro47/control-horas-app",
      tecnologias: ["Java", "SpringBoot", "Kotlin"],
    },
    {
      titulo: "Api Gestión de Taller",
      descripcion: "Sitio personal hecho con React",
      link: "https://github.com/Acoro47/Control_taller",
      tecnologias: ["Java", "SpringBoot", "Kotlin"],
    },
  ];

  const proyectos = ["Java", "Springboot", "Kotlin", "React"];
  const otrasTecnologias = ["Odoo", "Python", "C#", "Javascript"];
  const handleSelect = (elemento: string) => {
    console.log("imprimiendo", elemento);
  };
  return (
    <>
      <div className="container my-5">
        {/* Header */}
        <header className="text-center mb-5">
          <Title />
        </header>
        {/* Sección proyectos*/}
        <section id="projects" className="mb-5">
          <h2 className="mb-4 text-center">Proyectos</h2>
          <div className="row g-4">
            {proyectos1.map((proyecto, i) => (
              <div className="col-12 col-md-6 col-lg-4" key={i}>
                <Card>
                  <CardBody
                    title={proyecto.titulo}
                    text={proyecto.descripcion}
                  />
                  <ul className="list-group list-group-flush mb-3">
                    {proyecto.tecnologias.map((tec) => (
                      <li key={tec} className="list-group-item">
                        {tec}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={proyecto.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-success"
                  >
                    Ver en GitHub
                  </a>
                  <a
                    href={proyecto.link}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-success m-3"
                  >
                    Ver demo
                  </a>
                </Card>
              </div>
            ))}
          </div>
        </section>

        {/* Sección Tecnologías */}
        <section id="projects" className="mb-5">
          <h2 className="mb-4 text-center">Tecnologías</h2>
          <div className="d-flex flex-wrap justify-content-center gap-4">
            <Card>
              <CardBody
                title="Tecnologías de Proyectos"
                text="Estas son las tecnologías que estamos utilizando en los proyectos actuales"
              />
              <List data={proyectos} onSelect={handleSelect} />
              <button className="btn btn-primary">
                Ver demos de proyectos
              </button>
            </Card>

            <Card>
              <CardBody
                title="Otras Tecnologías"
                text="Estas son tecnologías que he utilizado en otros proyectos"
              />
              <List data={otrasTecnologias} onSelect={handleSelect} />
            </Card>
          </div>
        </section>
        {/* Sección Contacto */}
        <section id="contact" className="text-center">
          <h2 className="mb-3">Contacto</h2>
          <p>
            Encuentrame en {""}
            <a
              href="https://github.com/Acoro47"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>{" "}
            |{" "}
            <a
              href="https://linkedin.com/in/abel-contreras-romance"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>{" "}
            | <a href="mailto:abelcontry@gmail.com">Email</a>
          </p>
        </section>
      </div>
    </>
  );
}

export default App;

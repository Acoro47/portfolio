import foto_carnet from "../assets/avatar.png";

type Props = {};

export default function Title({}: Props) {
  return (
    <>
      <div className="d-flex justify-content-center gap-3 flex-wrap">
        <img
          src={foto_carnet}
          alt="Imagen encabezado"
          className="avatar"
          style={{ width: "100px", height: "100px", objectFit: "cover" }}
        />
        <h1 className="text-center">Abel Contreras Romance</h1>
      </div>

      <h3 className="text-center">Desarrollador de Software</h3>
      <section className="description">
        <div className="d-flex text-center"></div>
        <h4>Sobre mi...</h4>
        <p>
          Soy una persona apasionado por la tecnología desde hace mucho tiempo,
          pero no ha podido ser hasta hace poco cuando pude acabar los estudios,
          al final cuando uno se propone algo que le gusta, lo acaba
          consiguiendo.
        </p>
      </section>
    </>
  );
}

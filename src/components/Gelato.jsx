function Gelato({ icecream }) {

  const { id, nome, img, descrizione, prezzo, categoria } = icecream;
  return (
    <article key={id} className="ice-cream d-flex justify-content-between p-1">
      <div className="img-wrapper">
        <img src={img} alt={nome} className="" />
      </div>
      <section className="p-2">
        <header className="d-flex align-items-start justify-content-between p-2">
          <div className="text-start">
            <h5 className="">{nome}</h5>
            <h6 className="">{categoria}</h6>
          </div>
          <span className="badge bg-info text-dark fw-bold">
            {(prezzo / 100).toFixed(2) + "€"}
          </span>
        </header>
        <p className="fs-6 text-start">{descrizione}</p>
      </section>
    </article>
  );
}

export default Gelato;

import { useState } from "react";

function Sidebar({ isOpen, onClose, onAddGelato }) {
  const [formData, setFormData] = useState({
    nome: "",
    img: "",
    descrizione: "",
    prezzo: "",
    categoria: "coppetta",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Crea il nuovo gelato con un id univoco
    const nuovoGelato = {
      id: Date.now(),
      nome: formData.nome,
      img: formData.img,
      descrizione: formData.descrizione,
      prezzo: parseInt(formData.prezzo),
      categoria: formData.categoria,
    };

    onAddGelato(nuovoGelato);

    // Reset del form
    setFormData({
      nome: "",
      img: "",
      descrizione: "",
      prezzo: "",
      categoria: "coppetta",
    });

    onClose();
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`sidebar-overlay ${isOpen ? "active" : ""}`}
        onClick={onClose}
      ></div>

      {/* Sidebar */}
      <div className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <h4>Aggiungi Nuovo Gelato</h4>
          <button className="btn btn-close" onClick={onClose}></button>
        </div>

        <form onSubmit={handleSubmit} className="sidebar-form">
          <div className="mb-3 d-flex flex-column align-items-start">
            <label htmlFor="nome" className="form-label text-left">
              Nome
            </label>
            <input
              type="text"
              className="form-control"
              id="nome"
              name="nome"
              value={formData.nome}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3 d-flex flex-column align-items-start">
            <label htmlFor="img" className="form-label text-left">
              URL Immagine
            </label>
            <input
              type="url"
              className="form-control"
              id="img"
              name="img"
              value={formData.img}
              onChange={handleChange}
              required
            />
          </div>

          <div className="mb-3 d-flex flex-column align-items-start">
            <label htmlFor="descrizione" className="form-label text-left">
              Descrizione
            </label>
            <textarea
              className="form-control"
              id="descrizione"
              name="descrizione"
              rows="3"
              value={formData.descrizione}
              onChange={handleChange}
              required
            ></textarea>
          </div>

          <div className="mb-3 d-flex flex-column align-items-start">
            <label htmlFor="prezzo" className="form-label text-left">
              Prezzo
            </label>
            <input
              type="number"
              className="form-control"
              id="prezzo"
              name="prezzo"
              value={formData.prezzo}
              onChange={handleChange}
              min="0"
              required
            />
          </div>

          <div className="mb-3 d-flex flex-column align-items-start">
            <label htmlFor="categoria" className="form-label text-left">
              Categoria
            </label>
            <select
              className="form-select"
              id="categoria"
              name="categoria"
              value={formData.categoria}
              onChange={handleChange}
              required
            >
              <option value="coppetta">Coppetta</option>
              <option value="cono">Cono</option>
              <option value="stick">Stick</option>
            </select>
          </div>

          <div className="d-flex gap-2">
            <button type="submit" className="btn btn-primary flex-grow-1">
              Aggiungi Gelato
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
            >
              Annulla
            </button>
          </div>
        </form>
      </div>
    </>
  );
}

export default Sidebar;

import { useEffect, useState } from "react";
import Gelato from "./Gelato";
import Sidebar from "./Sidebar";
import axios from "axios";
// import data from "../fakeData";

const url = "https://react--course-api.herokuapp.com/api/v1/data/gelateria";

function Menu() {
  // Tutti i prodotti
  const [prodotti, setProdotti] = useState([]);

  // Bottone selezionato
  const [selected, setSelected] = useState(0);

  // Prodotti filtrati dallo state prodotti
  const [filtroProdotti, setFiltroProdotti] = useState(prodotti);

  // Stato per il caricamento
  const [isLoading, setIsLoading] = useState(true);

  // Stato di errore
  const [isError, setIsError] = useState(false);

  // Stato per la sidebar
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Categorie dei prodotti per i bottoni
  const categorie = [];
  prodotti.forEach((item) => {
    if (!categorie.includes(item.categoria)) categorie.push(item.categoria);
  })
  categorie.unshift("(tutti)");
  // console.log(categoria)

  // Filtro per categoria
  const filtroCategoria = (index) => {
    if (categorie[index] === "(tutti)") {
      setFiltroProdotti(prodotti);
    } else {
      setFiltroProdotti(
        prodotti.filter((el) => (el.categoria === categorie[index] ? el : "")),
      );
    }
  };


  useEffect(() => {
    filtroCategoria(selected);
  }, [prodotti, selected]);

  // Chiamata alla API
  const getData = async () => {
    setIsLoading(true);
    setIsError(false);
    axios
      .get(url)
      .then((res) => {
        setProdotti(res.data.data);
      })
      .catch((err) => console.log("Errore nel caricamento dei dati: ", err))
      .finally(() => {
          setIsLoading(false),
          setIsError(false);
      });

  };

  // Caricamento dati al primo render del componente
  useEffect(() => {
    getData();
  }, []);

  // Aggiunta nuovo gelato
  const aggiungiGelato = (nuovoGelato) => {
    setProdotti((prevProdotti) => [...prevProdotti, nuovoGelato]);
  };

  return (
    <>
    { }
      <section >
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 >Il nostro menu</h3>
          <button 
            className="btn btn-success"
            onClick={() => setIsSidebarOpen(true)}
          >
            + Aggiungi Gelato
          </button>
        </div>

        <nav className="d-flex gap-3">
          {categorie.map((categoria, index) => {
            return (
              <button
                key={index}
                className={`btn btn-default ${
                  index === selected && "btn-info"
                }`}
                onClick={() => {
                  setSelected(index);
                }}
              >
                {categoria}
              </button>
            );
          })}
        </nav>

        <hr />

        {!isLoading && !isError ? (
          <section className="d-flex gap-4 flex-wrap">
            {filtroProdotti.map((el) => (
              <Gelato key={el.id} icecream={el} />
            ))}
          </section>
        ) : !isLoading && isError ? (
          <section >
            <p className="text-center fw-bold text-red">
              Errore nel caricamento, controlla la console o ricarica la pagina
            </p>
          </section>
        ) : (
          <section className="m-auto">
            <p className="text-center">Sto cercando ...</p>
          </section>
        )}
      </section>

      {/* Sidebar per aggiungere nuovi gelati */}
      <Sidebar 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        onAddGelato={aggiungiGelato}
      />
    </>
  );
};

export default Menu;
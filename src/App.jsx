import Menu from "./components/Menu";

function App() {
  return (
    <div className="container mt-2">
      <div className="row">
        <div className="col text-center">
          <h1>La cremeria di Gigi</h1>
        </div>
      </div>
      <div className="row">
        <div className="col text-center">
          <Menu />
        </div>
      </div>
    </div>
  );
}

export default App;

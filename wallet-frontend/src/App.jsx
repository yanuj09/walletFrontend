import AdminPanel from "./components/AdminPanel";
import ClientPanel from "./components/clientPanel";

function App() {

  return (

    <div className="container">

      <h1 className="title">
        Wallet Transaction System
      </h1>

      <AdminPanel />

      <ClientPanel />

    </div>

  );

}

export default App;
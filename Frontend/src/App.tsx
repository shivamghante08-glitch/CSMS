import MainLayout from "./layouts/MainLayout";
import Login from "./pages/Login";

function App() {

  const token = localStorage.getItem("token");

  return (
    <>
      {token
        ? <MainLayout />
        : <Login />
      }
    </>
  );

}

export default App;
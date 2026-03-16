import "./assets/css/styles.css";
import { AppRouter } from "./router/AppRouter";
import Navbar from "./components/Navbar";
import RouterView from "./RouterView";

function App() {
  return (
    <AppRouter>
      <Navbar />
      <RouterView />
    </AppRouter>
  );
}

export default App;
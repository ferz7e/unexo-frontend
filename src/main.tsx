import { createRoot } from "react-dom/client";
import { SessionProvider } from "./auth/providers/sessionProvider";
import "./index.css";
import { App } from "./App";
import { Provider } from "./components/ui/provider";
import axios from "axios";

// Configuración global
axios.defaults.withCredentials = true; // agregue esta configuración para que la backend reconezca los credenciales de axios

createRoot(document.getElementById("root")!).render(
  <Provider>
    <SessionProvider>
      <App />
    </SessionProvider>
  </Provider>,
);

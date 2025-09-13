import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import { DBContextProvider } from "./DBContext";
import { init } from "./fileManager";

init();

ReactDOM.createRoot(document.getElementById("root") as HTMLElement).render(
  <React.StrictMode>
    <DBContextProvider>
      <App />
    </DBContextProvider>
  </React.StrictMode>,
);

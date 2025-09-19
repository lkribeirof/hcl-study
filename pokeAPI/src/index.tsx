import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

const rootProjetoBase = ReactDOM.createRoot(
  document.getElementById("rootProjetoBase") as HTMLElement
);
rootProjetoBase.render(
  //<React.StrictMode>
    <App />
  //</React.StrictMode>
);

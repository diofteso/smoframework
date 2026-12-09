import React from "react";
import ReactDOM from "react-dom/client";
import { HashRouter } from "react-router-dom";
import App from "./App";
import { WorkspaceProvider } from "./state/workspace";
import { ConsentProvider } from "./state/consent";
import "./styles.css";
import "./public.css";
import "./profile.css";
import "./policy.css";
import "./embed.css";
import "./assessment.css";
import "./programme.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HashRouter>
      <WorkspaceProvider>
        <ConsentProvider>
          <App />
        </ConsentProvider>
      </WorkspaceProvider>
    </HashRouter>
  </React.StrictMode>,
);

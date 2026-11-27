import React from "react";
import { createRoot } from "react-dom/client";
import Header from "./component/header.jsx";
import App from "./component/student.jsx";
import "./style.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
    throw new Error('Root element with id "root" was not found.');
}

createRoot(rootElement).render(
    <React.StrictMode>
        <Header />
        <App />
    </React.StrictMode>
);

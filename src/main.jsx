import React from "react";
import { createRoot } from "react-dom/client";
import Popup from "./popup/Popup.jsx";
import "./main.css"; // Tailwind imports

const container = document.getElementById("root");
const root = createRoot(container);
root.render(<Popup />);
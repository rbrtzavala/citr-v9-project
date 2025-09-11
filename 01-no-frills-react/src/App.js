import React from "react";
import { createRoot } from "react-dom/client";

const Pizza = (props) => {
  return React.createElement("div", {}, [
    React.createElement("h2", {}, props.name),
    React.createElement("p", {}, props.description),
  ]);
};

const App = () => {
  return React.createElement("div", {}, [
    React.createElement("h1", {}, "Padre Grino's !"),
    React.createElement(Pizza, {
      name: "Pandi",
      description: "Pepperoni",
    }),
    React.createElement(Pizza, {
      name: "Lulu",
      description: "Milk",
    }),
    React.createElement(Pizza, {
      name: "Tibbs",
      description: "Chips",
    }),
  ]);
};

const container = document.getElementById("root");
const root = createRoot(container);
root.render(React.createElement(App));

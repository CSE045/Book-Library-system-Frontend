import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import reportWebVitals from "./reportWebVitals";
import { createBrowserRouter, RouterProvider } from "react-router-dom";

import Home from "./Pages/Home";
import AddBookForm from "./Pages/AddBookForm";
import BookDetails from "./Pages/BookDetails";
import ViewBook from "./Pages/ViewBook";
import About from "./Pages/About";
import ContactUs from "./Pages/ContactUs";
import AdminDashboard from "./Pages/AdminDashboard";

const routeVariables = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/AddBookForm",
        element: <AddBookForm />,
      },
      {
        path: "/ViewBook",
        element: <ViewBook />,
      },
      {
        path: "/BookDetails/:BookId",
        element: <BookDetails />,
      },
      {
        path: "*",
        element: <h1>Page not found</h1>,
      },
      {
        path: "/About",
        element: <About />,
      },
      {
        path: "/ContactUs",
        element: <ContactUs />,
      },
      {
        path: "/AdminDashboard",
        element: <AdminDashboard />,
      },
    ],
  },
]);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <RouterProvider router={routeVariables} />
  </React.StrictMode>
);

reportWebVitals();

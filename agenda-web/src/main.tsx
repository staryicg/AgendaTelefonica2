import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./index.css";

import { AuthProvider } from "./auth/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";

import App from "./App";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ContactList from "./pages/ContactList";
import ContactForm from "./pages/ContactForm";

const router = createBrowserRouter([
  // RUTAS PÚBLICAS
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Register /> },

  // RUTAS PROTEGIDAS (solo si hay token)
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <App />,
        children: [
          { index: true, element: <ContactList /> },   // 👈 La agenda se carga aquí
          { path: "nuevo", element: <ContactForm /> },
          { path: "editar/:id", element: <ContactForm /> },
        ],
      },
    ],
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  </React.StrictMode>
);

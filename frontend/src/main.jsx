import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import App from "./App";
import LoginSignup from "./components/authenticate/LoginSignup";
import ProtectedRoute from "./routes/ProtectedRoute";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={<LoginSignup />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <App />
            </ProtectedRoute>
          }
        />

      </Routes>

    </BrowserRouter>
  </StrictMode>
);
import { Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Schedule from "./pages/Schedule";
import Messages from "./pages/Messages";
import Labs from "./pages/Labs";

function App() {
  const [loggedIn, setLoggedIn] = useState(false);

  // Simple protected route wrapper
  const Protected = ({ children }) => {
    return loggedIn ? children : <Navigate to="/" replace />;
  };

  return (
    <Routes>
      <Route path="/" element={<Login onLogin={() => setLoggedIn(true)} />} />

      <Route
        path="/dashboard"
        element={
          <Protected>
            <Dashboard />
          </Protected>
        }
      />

      <Route
        path="/schedule"
        element={
          <Protected>
            <Schedule />
          </Protected>
        }
      />

      <Route
        path="/messages"
        element={
          <Protected>
            <Messages />
          </Protected>
        }
     />

      <Route
         path="/labs"
         element={
           <Protected>
              <Labs />
           </Protected>
       }
      />


      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;

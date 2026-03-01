// import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
// import LoginForm from "./forms/LoginForm";
// import RegistrationForm from "./forms/RegistrationForm";

// function App() {
//   return (
//     <BrowserRouter>
//       <div className="min-h-screen bg-[#0d0b1a] text-white">
//         <Routes>
//           <Route path="/" element={<Navigate to="/login" />} />
//           <Route path="/login" element={<LoginForm />} />
//           <Route path="/register" element={<RegistrationForm />} />
//         </Routes>
//       </div>
//     </BrowserRouter>
//   );
// }

// export default App;

import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
} from "react-router-dom";
import LoginForm from "./forms/LoginForm";
import RegistrationForm from "./forms/RegistrationForm";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/login" />,
  },
  {
    path: "/login",
    element: <LoginForm />,
  },

  {
    path: "/register",
    element: <RegistrationForm />,
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}

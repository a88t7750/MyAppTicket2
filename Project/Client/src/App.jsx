import "./App.css";
import Login from "./pages/Login";
import Register from "./pages/Register";
import { BrowserRouter, Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";
import Admin from "./pages/Admin";
import Partner from "./pages/Partner";
import SingleMovie from "./pages/SingleMovie";
import BookShow from "./pages/BookShow";
import PaymentSuccess from "./pages/PaymentSuccess";
import MyBooking from "./pages/User/MyBooking";
import RoleBasedRoute from "./components/RoleBasedRoute";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { getCurrentUser } from "./calls/authCalls";
import { setUserData } from "./redux/userSlice";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    async function fetchCurrentUser() {
      try {
        const user = await getCurrentUser();
        if(user){
          dispatch(setUserData(user));
        }
      } catch (error) {
        console.error(error)
      }
    }
    fetchCurrentUser()
  },[]);

  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <RoleBasedRoute allowedRoles={["user"]}>
                  <Home />
                </RoleBasedRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/login"
            element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            }
          />
          <Route
            path="/register"
            element={
              <PublicRoute>
                <Register />
              </PublicRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <RoleBasedRoute allowedRoles={["admin"]}>
                  <Admin />
                </RoleBasedRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/partner"
            element={
              <ProtectedRoute>
                <RoleBasedRoute allowedRoles={["partner"]}>
                  <Partner />
                </RoleBasedRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/singlemovie/:id"
            element={
              <ProtectedRoute>
                <RoleBasedRoute allowedRoles={["user"]}>
                  <SingleMovie />
                </RoleBasedRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/bookshow/:id"
            element={
              <ProtectedRoute>
                <RoleBasedRoute allowedRoles={["user"]}>
                  <BookShow />
                </RoleBasedRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/payment-success"
            element={
              <ProtectedRoute>
                <RoleBasedRoute allowedRoles={["user"]}>
                  <PaymentSuccess />
                </RoleBasedRoute>
              </ProtectedRoute>
            }
          />
          <Route
            path="/mybooking"
            element={
              <ProtectedRoute>
                <RoleBasedRoute allowedRoles={["user"]}>
                  <MyBooking />
                </RoleBasedRoute>
              </ProtectedRoute>
            }
          />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;

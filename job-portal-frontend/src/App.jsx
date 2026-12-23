import { useState, useEffect } from 'react'
import { BrowserRouter, Routes } from "react-router-dom";
import './App.css'
import Navbar from './components/Navbar';
import CategorySection from './components/CategorySection';
import { Route } from 'react-router-dom';
import Jobs from './pages/Jobs';
import Login from './pages/Login';
import Register from './pages/Register';
import JobDetails from './pages/JobDetails';
import Profile from './pages/Profile';
import ProtectedRoute from './components/ProtectedRoute';
import SavedJobs from './pages/SavedJobs';
function App() {

  const [isLoggedIn, setIsLoggedIn] = useState(

    // !! converts any value to a boolean value

    !!localStorage.getItem("token")
  );

  const [isAuthChecking, setIsAuthChecking] = useState(true);

  useEffect(() => {
    async function verifyToken() {

      const token = localStorage.getItem("token");

      if (!token) {
        setIsLoggedIn(false);
        setIsAuthChecking(false);
        return;
      }

      try {
        const response = await fetch(
          "http://localhost:5000/api/auth/profile",
          {
            headers: {
              authorization: `Bearer ${token}`
            }
          }
        );

        if (response.ok) {
          setIsLoggedIn(true);
        } else {
          localStorage.removeItem("token");
          setIsLoggedIn(false);
        }
      } catch (error) {
        console.log("Token verification failed:", error);
        setIsLoggedIn(false);
      } finally {
        setIsAuthChecking(false);
      }
    }
    verifyToken();
  }, []);

  return (
    <>
      <BrowserRouter>
        <Navbar isLoggedIn={isLoggedIn}
          setIsLoggedIn={setIsLoggedIn}></Navbar>
        <Routes>
          <Route path='/saved-jobs' element={
            <ProtectedRoute isLoggedIn={isLoggedIn} isAuthChecking={isAuthChecking}>
              <SavedJobs></SavedJobs>
            </ProtectedRoute>
          }></Route>
          <Route path='/dashboard' element={<ProtectedRoute isLoggedIn={isLoggedIn} isAuthChecking={isAuthChecking}><CategorySection /></ProtectedRoute>}></Route>
          <Route path='/' element={<Login></Login>}></Route>
          <Route path='/login' element={<Login setIsLoggedIn={setIsLoggedIn}></Login>}></Route>
          <Route path='/register' element={<Register></Register>}></Route>
          <Route path='/profile' element={<ProtectedRoute isLoggedIn={isLoggedIn} isAuthChecking={isAuthChecking}><Profile /></ProtectedRoute>}></Route>
          <Route path='/jobs/:category' element={<Jobs />}></Route>
          <Route path='/jobs/:category/:jobId' element={<JobDetails />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App;


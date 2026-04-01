import React, { useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import Cookies from 'js-cookie';
import Login from "./Login";
import "../stylesheet/scripts/App.css";
import SignUp from "./SignUp";
import Home from './Home';
import Profile from './Profile';
import Explore from './Explore';
import Services from './Services';
import Area from './Area';
import ServicesPage from './ServicesPage';
import MyArea from './MyArea';
import DownloadAPK from './DownloadAPK';

const App: React.FC = () => {
  return (
    <Router>
      <AuthChecker>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/client.apk" element={<DownloadAPK />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/services" element={<Services />} />
          <Route path="/connect" element={<ServicesPage />} />
          <Route path="/area" element={<Area />} />
          <Route path="/my-area" element={<MyArea />} />
        </Routes>
      </AuthChecker>
    </Router>
  );
};

const AuthChecker: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const publicPaths = ['/', '/login', '/signup', '/client.apk', '/explore', '/services'];
    const isPublicPath = publicPaths.includes(location.pathname);

    const token = Cookies.get('access_token');

    if (!token && !isPublicPath) {
      navigate('/login');
    }
  }, [location, navigate]);

  return <>{children}</>;
};

export default App;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import Cookies from 'js-cookie';
import '../stylesheet/scripts/Home.css';
import Footer from '../components/Footer';
import ServiceCard from '../components/ServiceCard';
import Header from '../components/Header';
import Banner from '../components/Banner';

interface Service {
  id: number;
  service_name: string;
  service_descr: string;
  service_img: string;
  service_clr: string;
}

const Home: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const navigate = useNavigate();

  const handleCardClick = (serviceId: number, serviceName : string) => {
    localStorage.setItem("serviceId", serviceId.toString())
    localStorage.setItem("serviceName", serviceName);
    handleLogin();
  };  

  const handleLogin = () => {
    navigate("/login");
  };

  const handleGetServices = async () => {
    try {
      const response = await axios.get('http://localhost:8080/services', {
        headers: {
          'api_key': process.env.REACT_APP_API_KEY_VALUE,
        }
      });
      if (response.status === 200 && Array.isArray(response.data)) {
        setServices(response.data);
      }
    } catch (error) {
      console.error('Error fetching services:', error);
    }
  };

  useEffect(() => {
    handleGetServices();
  }, []);

  useEffect(() => {
    if (window.location.pathname === '/') {
      localStorage.removeItem("serviceId");
      Cookies.remove("access_token");
      Cookies.remove("laravel_session");
      Cookies.remove("XSRF-TOKEN");
    }
  })

  return (
    <div className="home">
      <Header/>
      <main className="main-content">
        <Banner backgroundImage={"/Home_Banner.png"} />
        <section className="services-section">
          {services.map((services, index) => (
            <ServiceCard
              key={index}
              title={services.service_name}
              description={services.service_descr}
              imageUrl={services.service_img}
              backgroundColor={services.service_clr}
              onClick={() => handleCardClick(services.id, services.service_name)}
            />
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Home;

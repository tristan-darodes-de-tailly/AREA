import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import axios from 'axios';
import Header from '../components/Header';
import InputField from '../components/InputField';
import ServiceCard from '../components/ServiceCard';
import Footer from '../components/Footer';
import Banner from '../components/Banner';
import '../stylesheet/scripts/Explore.css';

interface Service {
  id: number;
  service_name: string;
  service_descr: string;
  service_img: string;
  service_clr: string;
}

interface OAuthProvider {
  name: string;
  loginUrl: string;
  tokenParamName: string;
}

const oauthProviders: OAuthProvider[] = [
  {
    name: 'google',
    loginUrl: 'http://localhost:8080/accounts/login/google',
    tokenParamName: 'google_token',
  },
  {
    name: 'discord',
    loginUrl: 'http://localhost:8080/accounts/login/discord',
    tokenParamName: 'code',
  },
  {
    name: 'spotify',
    loginUrl: 'http://localhost:8080/accounts/login/spotify',
    tokenParamName: 'code',
  },
  {
    name: 'microsoft',
    loginUrl: 'http://localhost:8080/accounts/login/microsoft',
    tokenParamName: 'code',
  },
];

const Explore: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [services, setServices] = useState<Service[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const code = searchParams.get('code');
    const state = searchParams.get('state');
    const hash = location.hash;

    if (code && state) {
      handleOAuthCallback(state, code);
      navigate(location.pathname, { replace: true });
    } else if (hash) {
      const params = new URLSearchParams(hash.replace(/^#/, ''));
      const accessToken = params.get('access_token');
      if (accessToken) {
        handleOAuthCallback('google', accessToken);
        navigate(location.pathname, { replace: true });
      }
    }
  }, [location, navigate]);

  useEffect(() => {
    handleGetServices();
  }, []);

  const handleOAuthCallback = async (providerName: string, codeOrToken: string) => {
    const provider = oauthProviders.find(p => p.name === providerName.toLowerCase());
    if (!provider) {
      console.error(`Provider ${providerName} not found`);
      return;
    }

    try {
      const response = await axios.post(
        provider.loginUrl,
        { [provider.tokenParamName]: codeOrToken },
        {
          headers: {
            'Content-Type': 'application/json',
            api_key: process.env.REACT_APP_API_KEY_VALUE || '',
          },
        }
      );

      if (response.status === 200) {
        const accessToken = response.data.access_token;
        Cookies.set('access_token', accessToken, { sameSite: 'Lax', secure: false });
      } else {
        console.error(`Erreur lors de l'échange du code avec ${providerName}`);
      }
    } catch (error) {
      console.error(`${providerName} OAuth callback error:`, error);
    }
  };

  const handleGetServices = async () => {
    try {
      const response = await axios.get('http://localhost:8080/services', {
        headers: {
          api_key: process.env.REACT_APP_API_KEY_VALUE || '',
        },
      });
      if (response.status === 200 && Array.isArray(response.data)) {
        setServices(response.data);
      }
    } catch (error) {
      console.error('Error fetching services:', error);
    }
  };

  const handleNavigateToTriggers = (serviceId: number, serviceName: string) => {
    localStorage.setItem('serviceId', serviceId.toString());
    localStorage.setItem('serviceName', serviceName);
    navigate('/services');
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const filteredServices = services.filter(service =>
    service.service_name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="explore-page">
      <Header />
      <Banner backgroundImage="/explore_banner.png" />
      <div>
        <InputField
          id="search"
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          required={false}
          placeholder="Explore"
        />
        <div className="services-section">
          {filteredServices.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.service_name}
              description={service.service_descr}
              imageUrl={service.service_img}
              backgroundColor={service.service_clr}
              onClick={() => handleNavigateToTriggers(service.id, service.service_name)}
            />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Explore;

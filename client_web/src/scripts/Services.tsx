import React, { useState, useEffect } from 'react';
import { reactLocalStorage } from 'reactjs-localstorage';
import { useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import Cookies from 'js-cookie';
import Header from '../components/Header';
import InputField from '../components/InputField';
import ServiceCard from '../components/ServiceCard';
import Footer from '../components/Footer';
import Banner from '../components/Banner';
import '../stylesheet/scripts/Explore.css';

interface ServiceItem {
  id: number;
  name: string;
  description: string;
  service_clr: string;
  type: 'action' | 'reaction';
}

interface ServiceDetails {
  id: number;
  service_name: string;
  service_descr: string;
  service_img: string;
  service_clr: string;
  service_banner: string;
}

const Services: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [items, setItems] = useState<ServiceItem[]>([]);
  const [service, setService] = useState<ServiceDetails | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      const hash = location.hash;
      const params = new URLSearchParams(hash.replace(/^#/, ''));
      const accessToken = params.get('access_token');
      const searchParams = new URLSearchParams(location.search);
      const code = searchParams.get('code');
      const state = searchParams.get('state');

      if (code && state) {
        if (state === 'discord') {
          await handleDiscordOAuthCallback(code);
        } else if (state === 'spotify') {
          await handleSpotifyOAuthCallback(code);
        } else if (state === 'microsoft') {
          await handleBattleNetOAuthCallback(code);
        }
        navigate(location.pathname, { replace: true });
      } else if (accessToken) {
        await handleGoogleOAuthCallback(accessToken);
        navigate(location.pathname, { replace: true });
      }
      await handleGetServices();
      await handleGetServiceDetails();
    };
    fetchData();
  }, []);

  const handleGoogleOAuthCallback = async (accessToken: string) => {
    try {
      const response = await axios.post(
        'http://localhost:8080/accounts/login/google',
        { google_token: accessToken },
        {
          headers: { api_key: process.env.REACT_APP_API_KEY_VALUE || '' },
        }
      );
      if (response.status === 200) {
        Cookies.set('access_token', response.data.access_token, { sameSite: 'Lax', secure: false });
      }
    } catch (error) {
      console.error('OAuth login error with Google:', error);
    }
  };

  const handleDiscordOAuthCallback = async (code: string) => {
    try {
      const response = await axios.post(
        'http://localhost:8080/accounts/login/discord',
        { discord_token: code },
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
        console.error("Erreur lors de l'échange du code avec Discord");
      }
    } catch (error) {
      console.error('Discord OAuth callback error:', error);
    }
  };

  const handleSpotifyOAuthCallback = async (code: string) => {
    try {
      const response = await axios.post(
        'http://localhost:8080/accounts/login/spotify',
        { spotify_token: code },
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
        console.error("Erreur lors de l'échange du code avec Spotify");
      }
    } catch (error) {
      console.error('Spotify OAuth callback error:', error);
    }
  };

  const handleBattleNetOAuthCallback = async (code: string) => {
    try {
      const response = await axios.post(
        'http://localhost:8080/accounts/login/microsoft',
        { battlenet_token: code },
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
        console.error("Erreur lors de l'échange du code avec BattleNet");
      }
    } catch (error) {
      console.error('BattleNet OAuth callback error:', error);
    }
  };

  const handleGetServices = async () => {
    try {
      const actionsResponse = await axios.get(
        `http://localhost:8080/services/${reactLocalStorage.get('serviceId')}/actions`,
        {
          headers: {
            api_key: process.env.REACT_APP_API_KEY_VALUE,
            access_token: Cookies.get('access_token'),
          },
        }
      );

      const actionsData: ServiceItem[] = actionsResponse.data.map((action: any) => ({
        id: action.id,
        name: action.action_name,
        description: action.action_descr,
        service_clr: action.service_clr,
        type: 'action',
      }));

      const reactionsResponse = await axios.get(
        `http://localhost:8080/services/${reactLocalStorage.get('serviceId')}/reactions`,
        {
          headers: {
            api_key: process.env.REACT_APP_API_KEY_VALUE,
            access_token: Cookies.get('access_token'),
          },
        }
      );

      const reactionsData: ServiceItem[] = reactionsResponse.data.map((reaction: any) => ({
        id: reaction.id,
        name: reaction.reaction_name,
        description: reaction.reaction_descr,
        service_clr: reaction.service_clr,
        type: 'reaction',
      }));

      const combinedData = [...actionsData, ...reactionsData];
      setItems(combinedData);
    } catch (error) {
      console.error('Error fetching actions and reactions:', error);
    }
  };

  const handleGetServiceDetails = async () => {
    try {
      const response = await axios.get(
        `http://localhost:8080/services/${reactLocalStorage.get('serviceId')}`,
        {
          headers: {
            api_key: process.env.REACT_APP_API_KEY_VALUE,
            access_token: Cookies.get('access_token'),
          },
        }
      );

      if (response.status === 200) {
        setService(response.data);
      }
    } catch (error) {
      console.error('Error fetching service details:', error);
    }
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const filteredServices = items.filter(item =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <>
      <div className="explore-page">
        <Header />
        {service && <Banner backgroundImage={service.service_banner} />}
        <InputField
          id="search"
          type="text"
          value={searchTerm}
          onChange={handleSearchChange}
          required={false}
          placeholder="Search"
          className="classform-control input-field"
          />
        <div className="services-section">
          {filteredServices.map((item, index) => (
            <ServiceCard
            key={index}
            title={item.name}
            description={item.description}
            imageUrl=""
            backgroundColor={item.service_clr}
            onClick={() => navigate('/area')}
            />
            ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Services;

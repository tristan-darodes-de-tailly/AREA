import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Cookies from 'js-cookie';
import Header from '../components/Header';
import Footer from '../components/Footer';
import Banner from '../components/Banner';
import ServiceCard from '../components/ServiceCard';
import '../stylesheet/scripts/ServicesPage.css';

interface Service {
  id: number;
  service_name: string;
  service_descr: string;
  service_img: string;
  service_clr: string;
  is_connected: boolean;
}

interface OAuthProvider {
  name: string;
  authUrl: string;
  clientId: string;
  scope: string | string[];
  responseType: string;
  state?: string;
  scopeSeparator?: string;
  tokenParamName: string;
  loginUrl: string;
  extraParams?: { [key: string]: string };
}

const oauthProviders: OAuthProvider[] = [
  {
    name: 'google',
    authUrl: 'https://accounts.google.com/o/oauth2/auth',
    clientId: process.env.REACT_APP_GOOGLE_CLIENT_ID!,
    scope: [
      'openid',
      'email',
      'profile',
      'https://www.googleapis.com/auth/gmail.modify',
      'https://www.googleapis.com/auth/games',
      'https://www.googleapis.com/auth/youtube',
      'https://www.googleapis.com/auth/drive',
    ],
    responseType: 'token',
    state: 'google',
    scopeSeparator: ' ',
    tokenParamName: 'google_token',
    loginUrl: 'http://localhost:8080/connect/',
  },
  {
    name: 'discord',
    authUrl: 'https://discord.com/oauth2/authorize',
    clientId: process.env.REACT_APP_DISCORD_CLIENT_ID!,
    scope: ['identify', 'email', 'bot', 'guilds', 'guilds.join'],
    responseType: 'code',
    state: 'discord',
    scopeSeparator: ' ',
    tokenParamName: 'code',
    loginUrl: 'http://localhost:8080/connect/',
  },
  {
    name: 'spotify',
    authUrl: 'https://accounts.spotify.com/authorize',
    clientId: process.env.REACT_APP_SPOTIFY_CLIENT_ID!,
    scope: [
      'user-read-email',
      'user-read-private',
      'user-modify-playback-state',
      'playlist-modify-private',
      'playlist-modify-public',
    ],
    responseType: 'code',
    state: 'spotify',
    scopeSeparator: ' ',
    tokenParamName: 'code',
    loginUrl: 'http://localhost:8080/connect/',
  },
  {
    name: 'microsoft',
    authUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
    clientId: process.env.REACT_APP_MICROSOFT_CLIENT_ID!,
    scope: [
      'openid',
      'email',
      'profile',
      'offline_access',
      'User.Read',
      'Files.ReadWrite.All',
    ],
    responseType: 'code',
    state: 'microsoft',
    scopeSeparator: ' ',
    tokenParamName: 'code',
    loginUrl: 'http://localhost:8080/connect/',
  },
];

const ServicesPage: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const location = useLocation();
  const navigate = useNavigate();
  const [showWhatsAppModal, setShowWhatsAppModal] = useState(false);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    const token = Cookies.get('access_token');
    const arrayToken = token && token.split('.');
    const tokenPayload = arrayToken && JSON.parse(atob(arrayToken[1]));

    try {
      const [servicesResponse, connectionsResponse] = await Promise.all([
        axios.get('http://localhost:8080/services', {
          headers: {
            api_key: process.env.REACT_APP_API_KEY_VALUE,
            access_token: token,
          },
        }),
        axios.get(`http://localhost:8080/connect/${tokenPayload.userId}`, {
          headers: {
            api_key: process.env.REACT_APP_API_KEY_VALUE,
            access_token: token,
          },
        }),
      ]);

      if (
        servicesResponse.status === 200 &&
        Array.isArray(servicesResponse.data) &&
        connectionsResponse.status === 200 &&
        Array.isArray(connectionsResponse.data)
      ) {
        const servicesData = servicesResponse.data;
        const connectionsData = connectionsResponse.data;

        const servicesWithConnectionStatus = servicesData.map((service: any) => {
          const connection = connectionsData.find((conn: any) => conn.id === service.id);
          const isConnected = connection ? connection.connect : false;

          return {
            ...service,
            is_connected: isConnected,
          };
        });

        setServices(servicesWithConnectionStatus);
      }
    } catch (error) {
      console.error('Error fetching services:', error);
    }
  };

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const code = searchParams.get('code');
    const state = searchParams.get('state');
    const hash = location.hash;

    if (code && state) {
      handleOAuthCallback(state, code);
      window.history.replaceState(null, '', location.pathname);
    } else if (hash) {
      const params = new URLSearchParams(hash.replace(/^#/, ''));
      const accessToken = params.get('access_token');
      if (accessToken) {
        handleOAuthCallback('google', accessToken);
        window.history.replaceState(null, '', location.pathname);
      }
    }
  }, [location]);

  const handleOAuthCallback = async (providerName: string, codeOrToken: string) => {
    const token = Cookies.get("access_token");
    const arrayToken = token && token.split('.');
    const tokenPayload = arrayToken && JSON.parse(atob(arrayToken[1]));
    const provider = oauthProviders.find((p) => p.name === providerName.toLowerCase());
    if (!provider) {
      console.error(`Provider ${providerName} not found`);
      return;
    }

    try {
      const response = await axios.post(
        `${provider.loginUrl}${tokenPayload.userId}/${provider.name}`,
        { [provider.tokenParamName]: codeOrToken },
        {
          headers: {
            'Content-Type': 'application/json',
            api_key: process.env.REACT_APP_API_KEY_VALUE || '',
            access_token: Cookies.get('access_token') || '',
          },
        }
      );

      if (response.status === 200) {
        setServices((prevServices) =>
          prevServices.map((service) =>
            service.service_name.toLowerCase() === providerName.toLowerCase()
              ? { ...service, is_connected: true }
              : service
          )
        );
      } else {
        console.error(`Erreur lors de l'échange du code avec ${providerName}`);
      }
    } catch (error) {
      console.error(`${providerName} OAuth callback error:`, error);
    }
  };

  const handleToggle = (service: Service) => {
    if (service.service_name.toLowerCase() === 'whatsapp') {
      setShowWhatsAppModal(true);
      return;
    }

    if (service.is_connected) {
      disconnectService(service.id, service);
    } else {
      connectService(service);
    }
  };

  const connectService = (service: Service) => {
    const provider = oauthProviders.find(
      (p) => p.name.toLowerCase() === service.service_name.toLowerCase()
    );
    if (!provider) {
      console.error('Service non pris en charge pour la connexion:', service.service_name);
      return;
    }

    const { authUrl, clientId, scope, responseType, state, scopeSeparator = ' ' } = provider;

    if (!clientId) {
      console.error(`Client ID for ${provider.name} not found`);
      return;
    }

    const redirectUri = `${window.location.origin}/connect`;

    const params = new URLSearchParams();
    params.append('client_id', clientId);
    params.append('redirect_uri', redirectUri);
    params.append('response_type', responseType);

    let scopeString = '';
    if (Array.isArray(scope)) {
      scopeString = scope.join(scopeSeparator);
    } else {
      scopeString = scope;
    }
    params.append('scope', scopeString);

    if (state) {
      params.append('state', state);
    }
    if (provider.extraParams) {
      Object.entries(provider.extraParams).forEach(([key, value]) => {
        params.append(key, value);
      });
    }

    const authUrlWithParams = `${authUrl}?${params.toString()}`;

    window.location.href = authUrlWithParams;
  };

  const disconnectService = async (serviceId: number, service: Service) => {
    const token = Cookies.get('access_token');
    const arrayToken = token && token.split('.');
    const tokenPayload = arrayToken && JSON.parse(atob(arrayToken[1]));
    try {
      const response = await axios.delete(
        `http://localhost:8080/connect/${tokenPayload.userId}/${service.service_name.toLowerCase()}`,
        {
          headers: {
            api_key: process.env.REACT_APP_API_KEY_VALUE,
            access_token: Cookies.get('access_token') || '',
          },
        }
      );
      if (response.status === 200) {
        setServices((prevServices) =>
          prevServices.map((service) =>
            service.id === serviceId ? { ...service, is_connected: false } : service
          )
        );
      }
    } catch (error) {
      console.error(`Error disconnecting from service ${serviceId}:`, error);
    }
  };

  const servicesRequiringConnection = oauthProviders.map((p) => p.name.toLowerCase());

  return (
    <>
      <Header />
      <Banner backgroundImage="/Connect_banner.png" />
      <div className="services-container">
        {services.map((service) => {
          const requiresConnection = servicesRequiringConnection.includes(
            service.service_name.toLowerCase()
          );

          return (
            <ServiceCard
              key={service.id}
              title={service.service_name}
              description={service.service_descr}
              imageUrl={service.service_img}
              backgroundColor={service.service_clr}
              isConnected={service.is_connected}
              onConnectToggle={() => handleToggle(service)}
              onClick={() => {}}
            />
          );
        })}
      </div>
      {showWhatsAppModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Connexion to WhatsApp</h2>
            <p>
              To connect or disconnect to WhatsApp, please enter or remove your phone number on your profile page.
            </p>
            <div className="modal-buttons">
              <button onClick={() => setShowWhatsAppModal(false)}>Close</button>
              <button onClick={() => navigate('/profile')}>Go to the Profile</button>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default ServicesPage;

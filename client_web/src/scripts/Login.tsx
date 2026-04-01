import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Cookies from 'js-cookie';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import '../stylesheet/scripts/Login.css';
import InputField from '../components/InputField';
import OAuthButton from '../components/OAuthButton';
import LinkText from '../components/LinkText';
import Button from '../components/Button';
import NotificationBanner from '../components/NotificationBanner';
import Banner from '../components/Banner';
import Footer from '../components/Footer';

interface OAuthProvider {
  name: string;
  authUrl: string;
  clientId: string;
  scope: string | string[];
  responseType: string;
  state?: string;
  scopeSeparator?: string;
  extraParams?: { [key: string]: string };
}

const oauthProviders: OAuthProvider[] = [
  {
    name: 'Google',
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
    scopeSeparator: ' ',
  },
  {
    name: 'Discord',
    authUrl: 'https://discord.com/oauth2/authorize',
    clientId: process.env.REACT_APP_DISCORD_CLIENT_ID!,
    scope: [
      'identify',
      'email',
      'bot',
      'guilds',
      'guilds.join',
    ],
    responseType: 'code',
    state: 'discord',
    scopeSeparator: ' ',
  },
  {
    name: 'Spotify',
    authUrl: 'https://accounts.spotify.com/authorize',
    clientId: process.env.REACT_APP_SPOTIFY_CLIENT_ID!,
    scope: [
      'user-read-email',
      'user-read-private',
      'user-modify-playback-state',
      'playlist-modify-private',
      'playlist-modify-public'
    ],
    responseType: 'code',
    state: 'spotify',
    scopeSeparator: ' ',
  },
  {
    name: 'Microsoft',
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
  },
];

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [isLoggedin, setIsLoggedin] = useState<boolean>(false);
  const [email, setEmail] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [notification, setNotification] = useState<{ message: string; type: string }>({ message: '', type: '' });
  const [notificationKey, setNotificationKey] = useState(0);

  const handleOAuthClick = (providerName: string) => {
    const provider = oauthProviders.find(p => p.name === providerName);
    if (!provider) {
      console.error(`Provider ${providerName} not found`);
      return;
    }

    const { authUrl, clientId, scope, responseType, state, scopeSeparator = ' ' } = provider;

    if (!clientId) {
      console.error(`Client ID for ${providerName} not found`);
      return;
    }

    const redirectUri = `${window.location.origin}/explore`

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

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await axios.post(
        'http://localhost:8080/accounts/login',
        { email, password },
        { headers: { api_key: process.env.REACT_APP_API_KEY_VALUE } }
      );
      console.log(response);
      if (response.status === 200) {
        const accessToken = response.data.access_token;
        Cookies.set('access_token', accessToken, { sameSite: 'Lax', secure: false });
        setIsLoggedin(true);
      } else {
        triggerNotification('Login failed: Invalid credentials', 'error');
      }
    } catch (error: any) {
      triggerNotification(`${error.message}`, 'error');
    }
  };

  const triggerNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setNotificationKey(prevKey => prevKey + 1);
  };

  useEffect(() => {
    if (isLoggedin) {
      navigate('/explore');
    }
  }, [isLoggedin, navigate]);

  useEffect(() => {
    if (window.location.pathname === '/') {
      localStorage.removeItem('serviceId');
      Cookies.remove('access_token');
    }
  });

  return (
    <>
      <Banner backgroundImage="/Login_banner.png" />
      <div className="login-container">
        <div className="login-card">
          {notification.message && (
            <NotificationBanner key={notificationKey} message={notification.message} type={notification.type} />
          )}
          <form onSubmit={handleLogin} className="login-form mb-3">
            <InputField
              id="email"
              label="Email"
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              placeholder="youremail@gmail.com"
            />
            <InputField
              id="password"
              label="Password"
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              placeholder="ExamplePassword@"
            />
            <Button label="Log in" onClick={e => handleLogin(e as any)} type="submit" className="btn-primary" />
          </form>
          <div className="separator">OR</div>
          <OAuthButton text="Continue with Google" onClick={() => handleOAuthClick('Google')} className="google-button" />
          <OAuthButton text="Continue with Discord" onClick={() => handleOAuthClick('Discord')} className="discord-button" />
          <OAuthButton text="Continue with Spotify" onClick={() => handleOAuthClick('Spotify')} className="spotify-button" />
          <OAuthButton text="Continue with Microsoft" onClick={() => handleOAuthClick('Microsoft')} className="microsoft-button" />
          <div className="signup-prompt text-center mt-3">
            <p>
              Don't have an account? <LinkText text="Sign up" onClick={() => navigate('/signup')} />
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Login;

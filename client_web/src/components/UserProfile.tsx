import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';
import '../stylesheet/components/UserProfile.css';

const UserProfile: React.FC = () => {
    const navigate = useNavigate();
    const [picture, setPicture] = useState<string>("");
    const [username, setUsername] = useState<string>("");
    const [token, setToken] = useState<string | undefined>(Cookies.get("access_token"));
    const userImageUrl = 'https://via.placeholder.com/50';

    useEffect(() => {
        const interval = setInterval(() => {
            const fetchedToken = Cookies.get("access_token");
            if (fetchedToken) {
                setToken(fetchedToken);
                clearInterval(interval);
            }
        }, 100);

        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (token && window.location.pathname !== '/') {
            handleGetProfile(token);
        }
    }, [token]);

    const handleGetProfile = async (token: string) => {
        const arrayToken = token.split('.');
        const tokenPayload = JSON.parse(atob(arrayToken[1]));
        try {
            const response = await axios.get(`http://localhost:8080/accounts/${tokenPayload.userId}/profile`, {
                headers: {
                    'api_key': process.env.REACT_APP_API_KEY_VALUE,
                    'access_token': token
                }
            });
            if (response.data) {
                setPicture(response.data.picture);
                setUsername(response.data.username);
            }
        } catch (error) {
            console.error('Error fetching user profile:', error);
        }
    };

    const handleProfileClick = () => {
        navigate("/profile");
    };

    return (
        <>
            {window.location.pathname !== '/' &&
                <div className="user-profile">
                    <img src={picture || userImageUrl} alt="User Profile" className="profile-image" onClick={handleProfileClick} />
                    <span className="username-tooltip">{username}</span>
                </div>
            }
        </>
    );
};

export default UserProfile;

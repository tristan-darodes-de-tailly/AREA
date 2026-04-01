import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import ServiceCard from '../components/ServiceCard';
import Button from '../components/Button';
import Footer from '../components/Footer';
import Banner from '../components/Banner';
import '../stylesheet/scripts/MyArea.css';

interface Area {
  id: number;
  account_id: number;
  action_id: number;
  action_name: string;
  action_descr: string;
  action_param: object;
  reaction_id: number;
  reaction_name: string;
  reaction_descr: string;
  reaction_param: object;
  service_clr?: string;
}

const MyArea: React.FC = () => {
  const [areas, setAreas] = useState<Area[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    handleGetAreasByID();
  }, []);

  const handleGetAreasByID = async () => {
    const token = Cookies.get('access_token');
    const arrayToken = token && token.split('.');
    const tokenPayload = arrayToken && JSON.parse(atob(arrayToken[1]));
    try {
      const response = await axios.get(`http://localhost:8080/areas/account/${tokenPayload.userId}`, {
        headers: {
          api_key: process.env.REACT_APP_API_KEY_VALUE,
          access_token: token,
        },
      });
      console.log(response.data);
      setAreas(response.data);
    } catch (error) {
      console.error('Error fetching user areas:', error);
    }
  };

  const handleAreaClick = (areaId: number) => {
    console.log(`Area clicked: ${areaId}`);
  };

  const handleDelAreaByID = async (areaId: number) => {
    try {
      await axios.delete(`http://localhost:8080/areas/${areaId}`, {
        headers: {
          api_key: process.env.REACT_APP_API_KEY_VALUE,
          access_token: Cookies.get('access_token'),
        },
      });
      console.log(`Area ${areaId} deleted`);
      await handleGetAreasByID();
    } catch (error) {
      console.error('Error deleting area:', error);
    }
  };

  const handleExploreClick = () => {
    navigate('/area');
  };

  return (
    <div className="my-area-page">
      <Header />
      <Banner backgroundImage='/Myarea_banner.png'/>
      <div className="areas-container">
        {areas.length > 0 ? (
          areas.map((area) => (
            <ServiceCard
              key={area.id}
              title={`${area.action_name} ➔ ${area.reaction_name}`}
              description={`Action: ${area.action_descr}\nReaction: ${area.reaction_descr}`}
              imageUrl=""
              backgroundColor={area.service_clr || '#ffffff'}
              onClick={() => handleAreaClick(area.id)}
              onDelete={() => handleDelAreaByID(area.id)}
            />
          ))
        ) : (
          <div className="no-areas-message">
            <p>Oops, you haven't created any Areas yet, but you can fix that by clicking here:</p>
            <Button label="Create an Area" onClick={handleExploreClick} className='button'/>
          </div>
        )}
      </div>
      <Footer/>
    </div>
  );
};

export default MyArea;

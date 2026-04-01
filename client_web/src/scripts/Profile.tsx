import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import InputField from '../components/InputField';
import Button from '../components/Button';
import PhoneInput from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import '../stylesheet/scripts/Profile.css';
import Banner from '../components/Banner';
import Header from '../components/Header';
import Footer from '../components/Footer';

const Profile = () => {
  const [user, setUser] = useState({
    id: '',
    email: '',
    username: '',
    firstname: '',
    lastname: '',
    password: '',
    tel: '',
    picture: '',
  });
  const [editMode, setEditMode] = useState(false);
  const [imageError, setImageError] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    fetchUserData();
  }, []);

  const fetchUserData = async () => {
    const token = Cookies.get('access_token');
    const arrayToken = token && token.split('.');
    const tokenPayload = arrayToken && JSON.parse(atob(arrayToken[1]));
    try {
      const response = await axios.get(`http://localhost:8080/accounts/${tokenPayload.userId}`, {
        headers: {
          api_key: process.env.REACT_APP_API_KEY_VALUE,
          access_token: token,
        },
      });
      setUser(response.data);
    } catch (error) {
      console.error('Error fetching profile data:', error);
    }
  };

  const handleEditToggle = () => {
    setEditMode(!editMode);
    if (editMode) {
      setUser((prevState) => ({ ...prevState, password: '' }));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setUser((prevState) => ({
      ...prevState,
      [name]: value,
    }));
  };

  const handlePhoneChange = (value: string) => {
    setUser((prevState) => ({
      ...prevState,
      tel: value,
    }));
  };

  const handleSave = async () => {
    const token = Cookies.get('access_token');
    const { id, email, username, firstname, lastname, tel, password } = user;
    try {
      const updatePayload = {
        email,
        username,
        firstname,
        lastname,
        tel,
      };

      const profileResponse = await axios.put(`http://localhost:8080/accounts/${id}`, updatePayload, {
        headers: {
          api_key: process.env.REACT_APP_API_KEY_VALUE,
          access_token: token,
        },
      });

      if (password) {
        const passwordPayload = { password };

        const passwordResponse = await axios.put(
          `http://localhost:8080/accounts/${id}/password`,
          passwordPayload,
          {
            headers: {
              api_key: process.env.REACT_APP_API_KEY_VALUE,
              access_token: token,
            },
          }
        );

        if (passwordResponse.status === 200) {
          console.log('Password updated successfully');
        }
      }

      if (profileResponse.status === 200) {
        setEditMode(false);
        setUser((prevState) => ({ ...prevState, password: '' }));
      }
    } catch (error: any) {
      console.error('Error updating profile:', error.response ? error.response.data : error);
    }
  };

  const handleImageError = () => {
    setImageError(true);
  };

  const handleDeleteAccount = async () => {
    try {
      const token = Cookies.get('access_token');
      const response = await axios.delete(`http://localhost:8080/accounts/${user.id}`, {
        headers: {
          api_key: process.env.REACT_APP_API_KEY_VALUE,
          access_token: token,
        },
      });
      if (response.status === 200) {
        Cookies.remove('access_token');
        window.location.href = '/';
      }
    } catch (error) {
      console.error('Error deleting account:', error);
      alert('Failed to delete the account. Please try again.');
    }
  };

  const handleLogout = () => {
    Cookies.remove('access_token');
    Cookies.remove('laravel_session');
    Cookies.remove('XSRF-TOKEN');
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = '/';
  };

  return (
    <>
      <Header />
      <Banner backgroundImage="/Profile_banner.png" />
      <div className="profile-container">
        <div className="profile-card">
          <div className="profile-image-container">
            {user.picture && !imageError ? (
              <img
                src={user.picture}
                alt="Profile"
                className="profile-image"
                onError={handleImageError}
              />
            ) : (
              <svg
                width="150"
                height="150"
                viewBox="0 0 90 90"
                xmlns="http://www.w3.org/2000/svg"
                preserveAspectRatio="xMidYMid meet"
                className="profile-image"
              >
                <g
                  transform="translate(0,90) scale(0.1,-0.1)"
                  fill="#000000"
                  stroke="none"
                >
                  <path d="M395 803 c-37 -10 -87 -55 -106 -97 -34 -75 -17 -184 41 -264 36 -50
                  41 -109 11 -136 -10 -9 -50 -27 -89 -40 -112 -36 -147 -67 -159 -140 l-6 -36
                  363 0 363 0 -6 36 c-12 73 -55 110 -168 144 -36 11 -73 28 -82 38 -27 30 -21
                  86 13 134 112 154 57 352 -102 363 -29 2 -62 1 -73 -2z"/>
                </g>
              </svg>
            )}
          </div>
          {editMode ? (
            <div className="edit-mode">
              <InputField
                id="email"
                name="email"
                label="Email"
                type="text"
                value={user.email}
                onChange={handleChange}
                placeholder="Enter your email"
              />
              <InputField
                id="username"
                name="username"
                label="Username"
                type="text"
                value={user.username}
                onChange={handleChange}
                placeholder="Enter your username"
              />
              <InputField
                id="firstname"
                name="firstname"
                label="First Name"
                type="text"
                value={user.firstname}
                onChange={handleChange}
                placeholder="Enter your first name"
              />
              <InputField
                id="lastname"
                name="lastname"
                label="Last Name"
                type="text"
                value={user.lastname}
                onChange={handleChange}
                placeholder="Enter your last name"
              />
              <div className="phone-input-container">
                <label htmlFor="phone_number">Phone Number</label>
                <PhoneInput
                  country={'fr'}
                  value={user.tel}
                  onChange={handlePhoneChange}
                  inputProps={{
                    name: 'phone_number',
                    required: false,
                    autoFocus: false,
                  }}
                />
              </div>
              <InputField
                id="password"
                name="password"
                label="Password"
                type="password"
                value={user.password}
                onChange={handleChange}
                placeholder="New password"
              />
              <div className="button-group">
                <Button label="Save" onClick={handleSave} />
                <Button label="Cancel" onClick={handleEditToggle} />
              </div>
            </div>
          ) : (
            <div className="profile-info">
              <p><strong>Email:</strong> {user.email}</p>
              <p><strong>Username:</strong> {user.username}</p>
              <p><strong>First Name:</strong> {user.firstname}</p>
              <p><strong>Last Name:</strong> {user.lastname}</p>
              <p><strong>Phone Number:</strong> {user.tel}</p>
              <Button label="Edit" onClick={handleEditToggle} />
            </div>
          )}
          <div className="button-group">
            <Button label="Delete Account" onClick={() => setShowDeleteModal(true)} className="delete-button" />
            <Button label="Logout" onClick={handleLogout} className="logout-button" />
          </div>
        </div>
      </div>
      <Footer />

      {showDeleteModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <button className="close-button" onClick={() => setShowDeleteModal(false)}>x</button>
            <h2>Confirm Deletion</h2>
            <p>Are you sure you want to delete your account? This action is irreversible.</p>
            <div className="button-group">
              <Button label="Cancel" onClick={() => setShowDeleteModal(false)} />
              <Button label="Delete" onClick={handleDeleteAccount} className="delete-button" />
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Profile;

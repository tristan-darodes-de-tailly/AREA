import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Cookies from 'js-cookie';
import Header from '../components/Header';
import Footer from '../components/Footer';
import NotificationBanner from '../components/NotificationBanner';
import Modal from '../components/Modal';
import Banner from '../components/Banner';
import '../stylesheet/scripts/Area.css';

interface Trigger {
  id: number;
  action_name: string;
  action_descr: string;
  action_param: string;
  work: boolean;
}

interface Reaction {
  id: number;
  reaction_name: string;
  reaction_descr: string;
  reaction_param: string;
  work: boolean;
}

interface ParamDefinition {
  name: string;
  type: string;
  label: string;
}

const Area: React.FC = () => {
  const [triggers, setTriggers] = useState<Trigger[]>([]);
  const [selectedTriggerId, setSelectedTriggerId] = useState('');
  const [selectedTrigger, setSelectedTrigger] = useState<Trigger | undefined>(undefined);
  const [actionParams, setActionParams] = useState<ParamDefinition[]>([]);
  const [actionParamValues, setActionParamValues] = useState<{ [key: string]: string }>({});
  const [isActionParamModalOpen, setIsActionParamModalOpen] = useState(false);
  const [isActionParamFilled, setIsActionParamFilled] = useState(false);

  const [reactions, setReactions] = useState<Reaction[]>([]);
  const [selectedReactionId, setSelectedReactionId] = useState('');
  const [selectedReaction, setSelectedReaction] = useState<Reaction | undefined>(undefined);
  const [reactionParams, setReactionParams] = useState<ParamDefinition[]>([]);
  const [reactionParamValues, setReactionParamValues] = useState<{ [key: string]: string }>({});
  const [isReactionParamModalOpen, setIsReactionParamModalOpen] = useState(false);
  const [isReactionParamFilled, setIsReactionParamFilled] = useState(false);

  const [notification, setNotification] = useState({ message: '', type: '' });
  const [notificationKey, setNotificationKey] = useState(0);
  const [isSummaryModalOpen, setIsSummaryModalOpen] = useState(false);

  useEffect(() => {
    handleGetAllTriggers();
    handleGetAllReactions();
  }, []);

  const parseParams = (paramString: string): ParamDefinition[] => {
    const params: ParamDefinition[] = [];

    if (!paramString) {
      return params;
    }

    const paramList = paramString.split(';');
    for (const param of paramList) {
      const [name, type, label] = param.split(':');
      if (name && type && label) {
        params.push({ name, type, label });
      }
    }

    return params;
  };

  const handleGetAllTriggers = async () => {
    const token = Cookies.get("access_token");
    const arrayToken = token && token.split('.');
    const tokenPayload = arrayToken && JSON.parse(atob(arrayToken[1]));
    try {
      const response = await axios.get(`http://localhost:8080/actions/${tokenPayload.userId}/account`, {
        headers: {
          'api_key': process.env.REACT_APP_API_KEY_VALUE,
          'access_token': Cookies.get('access_token'),
        },
      });
      if (response.data) {
        setTriggers(response.data);
      }
    } catch (error) {
      console.error('Error fetching actions:', error);
    }
  };

  const handleGetAllReactions = async () => {
    const token = Cookies.get("access_token");
    const arrayToken = token && token.split('.');
    const tokenPayload = arrayToken && JSON.parse(atob(arrayToken[1]));
    try {
      const response = await axios.get(`http://localhost:8080/reactions/${tokenPayload.userId}/account`, {
        headers: {
          'api_key': process.env.REACT_APP_API_KEY_VALUE,
          'access_token': Cookies.get('access_token'),
        },
      });
      if (response.data) {
        setReactions(response.data);
      }
    } catch (error) {
      console.error('Error fetching reactions:', error);
    }
  };

  const processParamValues = (params: ParamDefinition[], values: { [key: string]: string }) => {
    const processedValues: { [key: string]: any } = {};

    params.forEach((param) => {
      const value = values[param.name];
      if (param.type === 'int') {
        processedValues[param.name] = parseInt(value);
      } else if (param.type === 'float') {
        processedValues[param.name] = parseFloat(value);
      } else {
        processedValues[param.name] = value;
      }
    });

    return processedValues;
  };

  const handleCreateAutomation = async () => {
    const token = Cookies.get('access_token');
    const arrayToken = token && token.split('.');
    const tokenPayload = arrayToken && JSON.parse(atob(arrayToken[1]));

    if (!tokenPayload || !tokenPayload.userId) {
      console.error('Token payload is invalid:', tokenPayload);
      return;
    }

    const actionParamProcessed = processParamValues(actionParams, actionParamValues);
    const reactionParamProcessed = processParamValues(reactionParams, reactionParamValues);

    try {
      const response = await axios.post(
        `http://localhost:8080/areas/account/${tokenPayload.userId}`,
        {
          action_id: parseInt(selectedTriggerId),
          reaction_id: parseInt(selectedReactionId),
          action_param: actionParamProcessed,
          reaction_param: reactionParamProcessed,
        },
        {
          headers: {
            'api_key': process.env.REACT_APP_API_KEY_VALUE,
            'access_token': token,
          },
        }
      );

      if (response.status === 200) {
        triggerNotification(response.data.msg || 'Area created successfully', 'success');
        setIsSummaryModalOpen(false);
        resetForm();
      }
    } catch (error: any) {
      triggerNotification(error.response?.data || 'Error creating Area', 'error');
    }
  };

  const triggerNotification = (message: string, type: string) => {
    setNotification({ message, type });
    setNotificationKey((prevKey) => prevKey + 1);
  };

  const isCreateButtonDisabled = () => {
    if (!selectedTriggerId || !selectedReactionId) return true;
    if (actionParams.length > 0 && !isActionParamFilled) return true;
    if (reactionParams.length > 0 && !isReactionParamFilled) return true;
    return false;
  };

  const handleOpenSummaryModal = () => {
    setIsSummaryModalOpen(true);
  };

  const resetForm = () => {
    setSelectedTriggerId('');
    setSelectedTrigger(undefined);
    setActionParams([]);
    setActionParamValues({});
    setIsActionParamFilled(false);

    setSelectedReactionId('');
    setSelectedReaction(undefined);
    setReactionParams([]);
    setReactionParamValues({});
    setIsReactionParamFilled(false);
  };

  const handleTriggerChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const triggerId = e.target.value;
    setSelectedTriggerId(triggerId);
    const selectedTrigger = triggers.find((t) => t.id === parseInt(triggerId));
    setSelectedTrigger(selectedTrigger);
    if (selectedTrigger) {
      const params = parseParams(selectedTrigger.action_param);
      setActionParams(params);

      const initialValues: { [key: string]: string } = {};
      params.forEach((param) => {
        initialValues[param.name] = '';
      });
      setActionParamValues(initialValues);

      if (params.length > 0) {
        setIsActionParamFilled(false);
        setIsActionParamModalOpen(true);
      } else {
        setIsActionParamFilled(true);
      }
    } else {
      setActionParams([]);
      setActionParamValues({});
      setIsActionParamFilled(false);
    }
  };

  const handleReactionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const reactionId = e.target.value;
    setSelectedReactionId(reactionId);
    const selectedReaction = reactions.find((r) => r.id === parseInt(reactionId));
    setSelectedReaction(selectedReaction);
    if (selectedReaction) {
      const params = parseParams(selectedReaction.reaction_param);
      setReactionParams(params);

      const initialValues: { [key: string]: string } = {};
      params.forEach((param) => {
        initialValues[param.name] = '';
      });
      setReactionParamValues(initialValues);

      if (params.length > 0) {
        setIsReactionParamFilled(false);
        setIsReactionParamModalOpen(true);
      } else {
        setIsReactionParamFilled(true);
      }
    } else {
      setReactionParams([]);
      setReactionParamValues({});
      setIsReactionParamFilled(false);
    }
  };

  return (
    <>
      <div className={`area-page ${isActionParamModalOpen || isReactionParamModalOpen || isSummaryModalOpen ? 'blur' : ''}`}>
        <Header />
        <Banner backgroundImage='/Area_banner.png'/>
        {notification.message && (
          <NotificationBanner key={notificationKey} message={notification.message} type={notification.type} />
        )}
        <div className="create-automation-container">
          <div className="automation-block">
            <div className="if-this-block">
              <div className="block-header">IF THIS</div>
              <div className="block-content">
                <select
                  value={selectedTriggerId}
                  onChange={handleTriggerChange}
                >
                  <option value="" disabled>
                    Choose a trigger service
                  </option>
                  {triggers.map((trigger) => (
                    <option key={trigger.id} value={trigger.id} disabled={!trigger.work}>
                      {trigger.action_name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="connector-line"></div>

            <div className="then-that-block">
              <div className="block-header">THEN THAT</div>
              <div className="block-content">
                <select
                  value={selectedReactionId}
                  onChange={handleReactionChange}
                >
                  <option value="" disabled>
                    Choose a reaction
                  </option>
                  {reactions.map((reaction) => (
                    <option key={reaction.id} value={reaction.id} disabled={!reaction.work}>
                      {reaction.reaction_name}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          <button className="create-button" onClick={handleOpenSummaryModal} disabled={isCreateButtonDisabled()}>
            Create Area
          </button>
        </div>
        <Footer />
      </div>
      <Modal isOpen={isActionParamModalOpen} onClose={() => setIsActionParamModalOpen(false)}>
        <h2>Fill in action parameters</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const allParamsFilled = actionParams.every((param) => actionParamValues[param.name]);
            if (allParamsFilled) {
              setIsActionParamFilled(true);
              setIsActionParamModalOpen(false);
            } else {
              alert('Please fill in all parameters');
            }
          }}
        >
          {actionParams.map((param) => (
            <div key={param.name} className="param-field">
              <label>{param.label}</label>
              <input
                type={param.type === 'int' ? 'number' : 'text'}
                value={actionParamValues[param.name] || ''}
                onChange={(e) => {
                  setActionParamValues({
                    ...actionParamValues,
                    [param.name]: e.target.value,
                  });
                }}
              />
            </div>
          ))}
          <button type="submit">Save</button>
        </form>
      </Modal>
      <Modal isOpen={isReactionParamModalOpen} onClose={() => setIsReactionParamModalOpen(false)}>
        <h2>Fill in reaction parameters</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const allParamsFilled = reactionParams.every((param) => reactionParamValues[param.name]);
            if (allParamsFilled) {
              setIsReactionParamFilled(true);
              setIsReactionParamModalOpen(false);
            } else {
              alert('Please fill in all parameters');
            }
          }}
        >
          {reactionParams.map((param) => (
            <div key={param.name} className="param-field">
              <label>{param.label}</label>
              <input
                type={param.type === 'int' ? 'number' : 'text'}
                value={reactionParamValues[param.name] || ''}
                onChange={(e) => {
                  setReactionParamValues({
                    ...reactionParamValues,
                    [param.name]: e.target.value,
                  });
                }}
              />
            </div>
          ))}
          <button type="submit">Save</button>
        </form>
      </Modal>
      <Modal isOpen={isSummaryModalOpen} onClose={() => setIsSummaryModalOpen(false)}>
        <h2>Confirm your Area</h2>
        <div className="summary-section">
          <h3>Action:</h3>
          <p>{selectedTrigger && selectedTrigger.action_name}</p>
          <ul>
            {actionParams.map((param) => (
              <li key={param.name}>
                {param.label} : {actionParamValues[param.name]}
              </li>
            ))}
          </ul>
          <button
            onClick={() => {
              setIsActionParamModalOpen(true);
              setIsSummaryModalOpen(false);
            }}
          >
            Edit action parameters
          </button>
        </div>
        <div className="summary-section">
          <h3>Reaction:</h3>
          <p>{selectedReaction && selectedReaction.reaction_name}</p>
          <ul>
            {reactionParams.map((param) => (
              <li key={param.name}>
                {param.label} : {reactionParamValues[param.name]}
              </li>
            ))}
          </ul>
          <button
            onClick={() => {
              setIsReactionParamModalOpen(true);
              setIsSummaryModalOpen(false);
            }}
          >
            Edit reaction parameters
          </button>
        </div>
        <button onClick={handleCreateAutomation}>Confirm and create Area</button>
      </Modal>
    </>
  );
};

export default Area;

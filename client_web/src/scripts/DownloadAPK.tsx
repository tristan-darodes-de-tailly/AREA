import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import '../stylesheet/scripts/DownloadAPK.css';
import Spinner from '../components/Spinner';

const DownloadAPK: React.FC = () => {
  const navigate = useNavigate();
  const hasDownloaded = useRef(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate(-1);
    }, 2000);

    if (!hasDownloaded.current) {
      hasDownloaded.current = true;
      
      const downloadFile = () => {
        const link = document.createElement('a');
        link.href = '/shared/app-release.apk';
        link.download = 'Area.apk';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      };
      
      downloadFile();

      return () => clearTimeout(timer);
    }

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <>
      <div className="download-page">
        <h1>APK Download...</h1>
        <p>Please wait while your download starts.</p>
      </div>
      <Spinner />
    </>
  );
};

export default DownloadAPK;

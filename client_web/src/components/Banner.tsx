// Banner.tsx
import React from 'react';
import '../stylesheet/components/Banner.css';

interface BannerProps {
  backgroundImage?: string;
}

const Banner: React.FC<BannerProps> = ({ backgroundImage }) => {
  const bannerStyle = {
    backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
  };

  return (
    <section className="banner" style={bannerStyle}>
      <div className="banner-content">
      </div>
    </section>
  );
};

export default Banner;

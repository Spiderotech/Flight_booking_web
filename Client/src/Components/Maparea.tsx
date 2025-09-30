import React from 'react';

const MapArea = () => {
  return (
    <div className='w-full h-[600px] '>
      <iframe
        src="https://www.google.com/maps/embed?..."
        width="100%"
        height="600"
        allowFullScreen=""
        loading="lazy"
        title="Hotel Location"
        className="rounded-lg"
      ></iframe>
    </div>
  );
};

export default MapArea;

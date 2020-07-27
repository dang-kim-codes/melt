// Get the current position of the device
import React from 'react';

const Locate = ({panTo}) => {
  const showLocation = (position) => {
    console.log(position);
    panTo({
      lat: position.coords.latitude,
      lng: position.coords.longitude,
    });
  }

  return (
    <button
      className="locate"
      onClick={() => {
        //navigator.geolocation.getCurrentPosition(success, error)
        navigator.geolocation.getCurrentPosition(showLocation, () => null);
      }}
    >
      <img src="/compass.svg" alt="compass" />
    </button>
  );
}

export default Locate;
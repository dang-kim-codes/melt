import API_KEY from '../../../config';
import React, { useState, useEffect } from "react";
import ReactMapGL, { Marker, Popup } from "react-map-gl";
import * as raidData from "../data/raid-data.json";
import App from './App'

export default function Trends() {
  const [viewport, setViewport] = useState({
    latitude: 40.7606,
    longitude: -73.9352,
    width: "100vw",
    height: "100vh",
    zoom: 9.6
  });
  const [selectedRaid, setSelectedRaid] = useState(null);

  useEffect(() => {
    const listener = e => {
      if (e.key === "Escape") {
        setSelectedRaid(null);
      }
    };
    window.addEventListener("keydown", listener);

    return () => {
      window.removeEventListener("keydown", listener);
    };
  }, []);

  const trend = (<ReactMapGL
    {...viewport}
    mapboxApiAccessToken={API_KEY.MAPBOX}
    mapStyle="mapbox://styles/mapbox/light-v10"
    onViewportChange={viewport => {
      setViewport(viewport);
    }}
  >
    {raidData.features.map(raid => (
      <Marker
        key={raid.date}
        latitude={raid.coordinates[1]}
        longitude={raid.coordinates[0]}
      >
        <button
          className="marker-btn"
          onClick={e => {
            e.preventDefault();
            setSelectedRaid(raid);
          }}
        >
          <img src="/redDot.svg" alt="red dot" />
        </button>
      </Marker>
    ))}
      {selectedRaid ? (
        <Popup
          latitude={selectedRaid.coordinates[1]}
          longitude={selectedRaid.coordinates[0]}
          onClose={() => {
            setSelectedRaid(null);
          }}
        >
          <div>
            <h4>{selectedRaid.location}</h4>
            <p>Raided on {selectedRaid.date}</p>
          </div>
        </Popup>
      ) : null}
  </ReactMapGL>)

let [showHomePage, setHomePage] = useState(false);
let [showButton, setButton] = useState(true);
let [showTrend, setTrend] = useState(true);

const homePage = <App/>

const btn = (
  <button className='back-arrow'
    onClick={() => {setHomePage(true); setButton(false); setTrend(false); } }>
    <i className="fa fa-arrow-left" aria-hidden="true"></i>
  </button>)

  return (
    <div>
      {showButton ? btn : null}
      {showTrend ? trend : null}
      {showHomePage ? homePage : null}
    </div>
  );
}
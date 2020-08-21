import API_KEY from '../../../config';
import React, { useState, useEffect } from "react";
import ReactMapGL, {Popup, Marker} from "react-map-gl";
import swal from '@sweetalert/with-react'
import * as raidData from "../data/raid-data.json";
import Home from './Home'

export default function Trends() {
  const [viewport, setViewport] = useState({
    latitude: 40.9606,
    longitude: -73.9352,
    width: "100vw",
    height: "100vh",
    zoom: 8.7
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
    mapStyle="mapbox://styles/mapbox/dark-v10"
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
          <div className="popup">
            <h4>{selectedRaid.location} - {selectedRaid.date}</h4>
            <p>{selectedRaid.description}</p>
          </div>
        </Popup>
      ) : null}
  </ReactMapGL>)

let [showHomePage, setHomePage] = useState(false);
let [showButton, setButton] = useState(true);
let [showTrend, setTrend] = useState(true);
let [popup, setPop] = useState(false);

const homePage = <Home/>


const popupBtn = (
  <div>
    <button className='popup-btn' onClick={
      ()=>swal(
      <div>
        <h3>IDP's 2018 ICE RAID TREND REPORTS </h3>
        <hr></hr>
        {" "}
          This map includes summaries of raids that have been reported to Immigrant Defense Project (IDP) in 2018.
          <br/> <br/>
          From the information collected, IDP has been able to interpret and extrapolate trends in the enforcement tactics used by ICE to target and arrest immigrants in the New York Metropolitan area.
          <br/> <br/>
          Each point on the map is an approximation based on the zip code or county of the raid, and therefore, not an exact location.
      </div>, {
        buttons: { cancel: true }
      })}>
    About ICE Trend Report Map</button>
  </div>)

const btn = (
  <button className='back-arrow'
    onClick={() => {setHomePage(true); setButton(false); setTrend(false); } }>
    <i className="fa fa-arrow-left" aria-hidden="true"></i>
  </button>)

  return (
    <div>
      {showButton ? btn : null}
      {showButton ? popupBtn : null}
      {showTrend ? trend : null}
      {showHomePage ? homePage : null}
    </div>
  );
}
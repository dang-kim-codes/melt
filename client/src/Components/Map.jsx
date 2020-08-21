import React, { useState, useEffect, useCallback, useRef } from 'react';
import axios from 'axios';
import { GoogleMap, useLoadScript, Marker, InfoWindow} from "@react-google-maps/api";
import regeneratorRuntime from "regenerator-runtime"
import mapStyles from "../../../public/mapStyles";
import Search from './Search';
import Locate from './Locate';
import GoogleMaps from './GoogleMaps';
import Home from './Home';
import API_KEY from '../../../config'

const libraries = ["places"];
  const mapContainerStyle = {
    width: '100vw',
    height: '100vh',
  };


  const options = {
    styles: mapStyles,
    disableDefaultUI: true,
    zoomControl: true,
  }

  // Initial coordinates
  let center = {
    lat: 39.011902,
    lng: -98.484245,
  }

  const Map = () => {
    const [markers, setMarkers] = useState([]);
    const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    const response = await axios.get("/raidMarkers");
    console.log(response.data);
    setMarkers(response.data);
  }
  // Options to pass to google maps
  //avoid rerendering map to original center location by assign to a variable

  // Send coordinates to db
  const postRaid = (coordinates) => {
    console.log('post raid', coordinates);
    axios.post('/raidMarkers', coordinates)
      .then(() => {fetchData()});
  }

  //  Load Google API
  const {isLoaded, loadError} = useLoadScript({
    googleMapsApiKey: API_KEY.GOOGLE_MAP,
    libraries,
    center
  });

  // Prevent rerenders when adding new markers
  const onMapClick = useCallback((e) => {
    setMarkers((current) => [...current,
      {
      lat: e.latLng.lat(),
      lng: e.latLng.lng(),
      time: new Date(),
    }]);
  }, [])

  // Persist location marker
  const mapRef = useRef();
  const onMapLoad = useCallback((map) => {
    mapRef.current = map;
  }, []);

  // Zoom to location address in search bar
  const panTo = useCallback(({ lat, lng }) => {
    mapRef.current.panTo({ lat, lng });
    mapRef.current.setZoom(14);
  }, []);

  let [showHomePage, setHomePage] = useState(false);
  let [showButton, setButton] = useState(true);
  let [showMap, setMap] = useState(true);
  let [showLocate, setLocate] = useState(true);
  let [showSearch, setSearch] = useState(true);

  const homePage = <Home/>

  const btn = (
    <button className='back-arrow'
      onClick={() => {setHomePage(true); setButton(false); setMap(false); setLocate(false); setSearch(false); } }>
      <i className="fa fa-arrow-left" aria-hidden="true"></i>
    </button>)

  const google = <GoogleMaps
                    mapContainerStyle={mapContainerStyle}
                    zoom={7}
                    center={center}
                    options={options}
                    onMapClick={onMapClick}
                    onMapLoad = {onMapLoad}
                    setSelected = {setSelected}
                    selected={selected}
                    markers={markers}
                  />
  const search = <Search panTo={panTo} postRaid={postRaid}/>
  const locate = <Locate panTo={panTo}/>

  if (loadError) return "Error laoding maps";
  if (!isLoaded) return "Loading maps";

  return (
    <div>
      {showButton ? btn : null}
      {showLocate ? locate : null}
      {showSearch ? search : null}
      {showMap ? google : null}
      {showHomePage ? homePage : null}
    </div>
  )
}

export default Map;
import React, { useState } from 'react';
import fire from '../../../fire'
import App from './App';
import Map from './Map';
import ListLawyers from './ListLawyers';
import Rights from './Rights';
import Trends from './Trends';
import swal from '@sweetalert/with-react'

const Home = () => {
  const [showApp, setApp] = useState(false);
  const [showHomePage, setHomePage] = useState(true);
  const [showMap, setMap] = useState(false);
  const [showLawyers, setLawyers] = useState(false);
  const [showRights, setRights] = useState(false);
  const [showTrends, setTrends] = useState(false);

  const logout = () => {
    fire.auth().signOut();
  }


  const handlePanic = () => {
    fetch('/sendsms', {
      method: 'POST',
      headers: {
        Accept: 'application/JSON',
        'Content-Type': 'application/JSON'
      },
      body: JSON.stringify({"data": "Hi mom. * insert urgent message here * "})
    });
    swal(
      <div>
        <h3> Sent SOS messages</h3>
        <span>
          Help messages are being sent to primary contacts.
          <br/>
          <b>Do not </b> open your door unless ICE shows you a judicial search or arrest warrant naming a person in your residence and/or areas to be searched at your address.
          <br/>
          In all other cases, <b>keep the door closed.</b>
          <br/>
          <b>State: “I do not consent to your entry.”</b>
        </span>
      </div>
    )
  }

  const homePage = (
    <div className='pageLayout'>
      <button
        className="panic-btn"
        onClick={() => handlePanic()}>
        SOS
      </button>

      <button
        className="btn"
        onClick={() => { setHomePage(false); setMap(true);}}>
        <i className="fas fa-map-pin"></i>
        {' '}Raid Map
      </button>

      <button
        className="btn"
        onClick={() => { setHomePage(false); setRights(true);}}>
        <i className="fas fa-scroll"></i>
        {' '}Your Rights
      </button>

      <button
        className="btn"
        onClick={() => { setHomePage(false); setLawyers(true);}}>
        <i className="fas fa-gavel"></i>
        {' '}Immigration Lawyers
      </button>

      <button
        className="btn"
        onClick={() => { setHomePage(false); setTrends(true);}}>
        <i className="fas fa-globe"></i>
        {' '}Trend Report
      </button>

      <button
        className="btn"
        onClick={() => { logout();}}>
        Logout
      </button>

    </div>
  )
  const map = <Map/>
  const rights = <Rights/>
  const lawyers = <ListLawyers/>
  const trends = <Trends />

  return (
    <div>
      {showHomePage ? homePage : null}
      {showMap ? map : null}
      {showRights ? rights : null}
      {showLawyers ? lawyers : null}
      {showTrends ? trends : null}
    </div>
  );
}

export default Home;
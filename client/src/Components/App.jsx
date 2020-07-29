import React from 'react';
import Map from './Map';
import ListLawyers from './ListLawyers';
import Rights from './Rights';
import Trends from './Trends';
import swal from '@sweetalert/with-react'

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showHomePage: true,
      showMap: false,
      showLawyers: false,
      showRights: false,
      showTrends: false,
    };

    this.handleMap = this.handleMap.bind(this);
    this.handlePanic = this.handlePanic.bind(this);
    this.handleLawyers = this.handleLawyers.bind(this);
    this.handleRights = this.handleRights.bind(this);
    this.handleTrends = this.handleTrends.bind(this);
  }


  handleMap(){
    this.setState({
      showHomePage: false, // turn off homepage
      showMap: true // turn on map page
    });
  }

  handleRights(){
    this.setState({
      showHomePage: false,
      showRights: true
    })
  }


  handleLawyers(){
    this.setState({
      showHomePage: false,
      showLawyers: true
    })
  }

  handleTrends(){
    this.setState({
      showHomePage: false,
      showTrends: true
    })
  }


  handlePanic(){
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
        <h3> Send SOS messages</h3>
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

  render() {
    const homePage = (
      <div className='pageLayout'>
        <button className="panic-btn" onClick={this.handlePanic}>SOS</button>
        <button className="btn" onClick={this.handleMap}><i className="fas fa-map-pin"></i> Raid Map</button>
        <button className="btn" onClick={this.handleRights}><i className="fas fa-scroll"></i> Your Rights</button>
        <button className="btn" onClick={this.handleLawyers}><i className="fas fa-gavel"></i> Immigration Lawyers</button>
        <button className="btn" onClick={this.handleTrends}><i className="fas fa-globe"></i> Trend Report</button>
        <button className="btn" ><i className="fas fa-language"></i> Translator</button>

      </div>
    )
    const map = <Map/>
    const rights = <Rights/>
    const lawyers = <ListLawyers/>
    const trends = <Trends />

    const {showHomePage, showMap, showLawyers, showRights, showTrends} = this.state;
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
}

export default App;
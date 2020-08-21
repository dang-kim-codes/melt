import { GoogleMap, useLoadScript, Marker, InfoWindow} from "@react-google-maps/api";
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { formatRelative } from "date-fns"; // when raid was spotted
import swal from '@sweetalert/with-react'

const GoogleMaps = (props) => {
  const {mapContainerStyle, zoom, center, options, onMapClick, onMapLoad, setSelected, selected, markers} = props;
  const newestRaid = markers[markers.length-1];

  const [thumbsUp, setThumbsUp] = useState(0);
  const [thumbsDown, setThumbsDown] = useState(0);
  if (newestRaid) {
    console.log('lat', String(center.lat))
    console.log('long', String(newestRaid.lng))
    if (String(newestRaid.lat).slice(0,4) === String(center.lat).slice(0,4)) {

      swal(<div>
        <h2>WARNING!</h2>
        ICE RAID 10 MILES AWAY
      </div>, {
        buttons: {
          cancel: "Your rights",
          defeat: "OK",
        },
      })
      .then((value) => {
        switch (value) {

          case "defeat":
            break;

          default:
            swal(<div>
              <h2>Remember your rights!</h2>
              - You do not have to open the door.
              <br/><br/>
              - You have the right to remain silent.
              <br/><br/>
              - You have the right to speak to a lawyer.
              <br/><br/>
              - If the agents don’t speak your language, ask for an interpreter. 
              <br/><br/>
              - If the agents want to enter, ask them if they have a warrant signed by a judge.
            </div>);
        }
      });

      // uncomment when ready to send messages
      fetch('/sendsms', {
        method: 'POST',
        headers: {
          Accept: 'application/JSON',
          'Content-Type': 'application/JSON'
        },
        body: JSON.stringify({"data": "Warning: ICE Raid nearby. 10 miles away."})
      });
    }
  }
  return (
    <div>
    <div>
        <GoogleMap
        mapContainerStyle={mapContainerStyle}
        zoom={4}
        center={center}
        options={options}
        onClick={onMapClick}
        onLoad = {onMapLoad}
        >
        {markers.map((marker, index) =>
          <Marker
            key={index}
            position={{ lat: marker.lat, lng: marker.lng }}
            // icon ={{
            //   url:'./dumpTrump.svg',
            //   scaledSize: new window.google.maps.Size(45,45),
            //   origin: new window.google.maps.Point(0,0),
            //   anchor: new window.google.maps.Point(15,15),
            // }}
            onClick= {() => {
              setSelected(marker);
            }}
          />
        )}

          {selected ? (
              <InfoWindow
                position={{ lat: selected.lat, lng: selected.lng }}
                onCloseClick={() => {
                  setSelected(null);
                }}
              >
                <div>
                  <p> Raid on {formatRelative(new Date(selected.time), new Date())}</p>
                  <button
                    onClick={()=> setThumbsUp(thumbsUp + 1)}
                  >
                    <i class="fas fa-thumbs-up"></i>
                    {thumbsUp}
                  </button>

                  {'    '}
                  <button
                    onClick={() => setThumbsDown(thumbsDown + 1)}
                  >
                    <i class="fas fa-thumbs-down"></i> {thumbsDown}
                  </button>
                </div>
              </InfoWindow>
            ) : null}
        </GoogleMap>
      </div>
    </div>
  )
}
export default GoogleMaps;
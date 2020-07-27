// Search for locations nearby user input
import "@reach/combobox/styles.css";
import { GoogleMap, useLoadScript, Marker, InfoWindow} from "@react-google-maps/api";
import React, { useState, useEffect, useCallback, useRef } from 'react';
import usePlacesAutocomplete, { getGeocode, getLatLng} from "use-places-autocomplete"; // manage search bar
"use-places-autocomplete"; // manage search bar
import { Combobox, ComboboxInput, ComboboxPopover, ComboboxList, ComboboxOption } from "@reach/combobox"; // display search results


const Search = (props) => {
  const panTo = props.panTo;
  const postRaid = props.postRaid;
  const { ready, value, suggestions: { status, data }, setValue, clearSuggestions } = usePlacesAutocomplete({
    requestOptions: {
      location: { lat: () => 40.712776, lng: () => -74.005974 },
      radius: 300 * 1000,
    },
  });

  const handleChange = (e) => {
    setValue(e.target.value);
  };

  const handleSelect = async (address) => {
    setValue(address, false);
    clearSuggestions();

    try {
      // Convert address to geo coordinates
      const results = await getGeocode({ address });
      const { lat, lng } = await getLatLng(results[0]);
      const time = new Date();
      panTo({ lat, lng });
      //console.log(lat, lng, time);

      postRaid({lat:lat, lng:lng, time:time});
    } catch (error) {
      console.log("Error searching for location", error);
    }
  };

  return (
    <div className="search">
      <Combobox onSelect={handleSelect}>
        <ComboboxInput
          value={value}
          onChange={handleChange}
          disabled={!ready}
          placeholder="Report Raid"
        />
        <ComboboxPopover>
          <ComboboxList>
            {status === "OK" &&
              data.map(({ id, description }) => (
                <ComboboxOption key={id} value={description} />
              ))}
          </ComboboxList>
        </ComboboxPopover>
      </Combobox>
    </div>
  );
}
export default Search;
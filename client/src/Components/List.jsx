import React from 'react';
import { Table } from 'react-bootstrap';

export default function List(props) {
  let address = '';
  for (const i of props.lawyer.location.display_address) {
    address += i + '\n';
  }
  return (
    <div className='tableLayout'>
      <table className="bg-white mb-0 table table-striped table-bordered">
        <tbody>
          <tr className="prop-table-row">
            <td className="text-monospace"> <img className="ptp-profile" src={props.lawyer.image_url} /></td>
            <td className="text-monospace">{props.lawyer.name} <br/>Rating: {props.lawyer.rating} <br/> Number: {props.lawyer.display_phone}</td>
            <td>{address}<br/><a href={props.lawyer.url}>Yelp</a><br/></td>
          </tr>
        </tbody>
      </table>
    </div>

  )
}


import React, { useState } from 'react';
import { Document, Page, pdfjs } from "react-pdf";
pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.js`;
import Home from './Home'
import employee from '../../../public/Employee.pdf';
import home from '../../../public/Home.pdf';
import Public from '../../../public/Public.pdf';

export default function Rights () {
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const [showHomePage, setHomePage] = useState(false);
  const [showButton, setButton] = useState(true);
  const [showDocs, setDocs] = useState(true);

  const homePage = <Home/>

  const btn = (
    <button className='back-arrow'
      onClick={() => {setHomePage(true); setButton(false); setDocs(false)} }>
      <i className="fa fa-arrow-left" aria-hidden="true"></i>
    </button>)

  function onDocumentLoadSuccess({ numPages }) {
    setNumPages(numPages);
  }

  const docs = (<div>
    <Document
        file={home}
        onLoadSuccess={onDocumentLoadSuccess}>
        <Page pageNumber={pageNumber} />
      </Document>
      <div>
        <Document
        file={Public}
        onLoadSuccess={onDocumentLoadSuccess}>
        <Page pageNumber={pageNumber} />
      </Document>
      </div>
    <div>
         <Document
        file={employee}
        onLoadSuccess={onDocumentLoadSuccess}>
        <Page pageNumber={pageNumber} />
      </Document>
    </div>

      </div>)

  return (
    <div>
      {showDocs ? docs : null}
      {showButton ? btn : null}
      {showHomePage ? homePage : null}
    </div>
  );
}


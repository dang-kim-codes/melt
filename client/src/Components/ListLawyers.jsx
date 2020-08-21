import React from 'react';
import $ from 'jquery';
import axios from 'axios';
import Home from './Home';
import List from './List';

class ListLawyers extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      zipcode:'',
      lawyers: [],
      showHomePage: false,
      showLawyers: true,
      showButton: true,
      showList: true,
    }
    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
    this.getData = this.getData.bind(this);
    this.handleHomePage = this.handleHomePage.bind(this);
  }

  getData() {
    const num = Number(this.state.zipcode);
    $.ajax({
      url: `/lawyers/${num}`,
      type: 'GET',
      success: (data) => {
        this.setState({
          lawyers: data
        })
      },
      error: (err) => {
        console.log('Error retrieving data');
      }
    })
  }

  handleHomePage(){
    this.setState({
      showLawyers: false, // turn off homepage
      showHomePage: true,
      showButton: false,
      showList: false,
    });
  }

  handleChange(e){
    this.setState({
      zipcode: e.target.value
    })
  }

  handleSubmit(e){
    e.preventDefault();
    this.getData();
  }

  render() {
    const button = (<button className='back-arrow' onClick={this.handleHomePage}><i class="fa fa-arrow-left" aria-hidden="true"></i></button>)

    const lawyers = this.state.lawyers;
    const {showLawyers, showHomePage, showButton, showList} = this.state;
    const homePage = <Home/>
    const list = (<div>{lawyers.map((lawyer, index) => <List key={index} lawyer={lawyer}/>)}</div>)
    const listLawyers = (<div className='lawyer-btn'>
        <div className="LocationAutosuggestInput__InputContainer-sc-113k62k-1 kyOPmV">
          <input type="text" onChange={this.handleChange} placeholder="Enter zipcode" className="LocationAutosuggestInput__Input-sc-113k62k-0 fiPKUr react-autosuggest__input"/>
          <div className="LocationAutosuggestInput__RightInnerIcon-sc-113k62k-2 ipfSpy">
          <div className="getUiSvgContainer__SvgContainer-sc-12y8qp5-0 wMoPt">
            <svg className="svg" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
              <path d="M27.816 25.935l-1.881 1.88-21.83-21.83 1.88-1.88 21.83 21.83zm-1.881-21.83l1.88 1.88-21.83 21.83-1.88-1.88 21.83-21.83z" fill="#869099"></path>
            </svg>
          </div>
          </div>
          <button className="LocationAutosuggestInput__RightIcon-sc-113k62k-3 search-btn" onClick={this.handleSubmit}>
            <div className="getUiSvgContainer__SvgContainer-sc-12y8qp5-0 iGygJj">
              <svg className="svg" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
              <path d="M20.756 18.876l6.155 6.154-1.88 1.881-6.155-6.155A9.269 9.269 0 0 1 13.3 22.61a9.31 9.31 0 1 1 9.31-9.31c0 2.091-.69 4.021-1.854 5.576zM13.3 19.95a6.65 6.65 0 1 0 0-13.3 6.65 6.65 0 0 0 0 13.3z" fill="#869099"></path>
              </svg>
            </div>
          </button>
        </div>
      </div>)
    return (
      <div>
        {showButton ? button : null}
        {showLawyers ? listLawyers : null}
        {showHomePage ? homePage : null}
        {showList ? list : null}
      </div>
    )
  }
}

export default ListLawyers;


//List is an array, send in an array
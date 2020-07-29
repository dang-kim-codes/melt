import React from 'react';
import App from './App'
import swal from '@sweetalert/with-react'
import Popup from "reactjs-popup";
import PasswordShowHide from './PasswordShowHide';

class Login extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showSignUp: true,
      showLogin: true,
      showHomePage: false,
      user: '',
      password: '',
    };
    this.handleLogin= this.handleLogin.bind(this);
    this.handleSignUp = this.handleSignUp.bind(this);
    this.handleDemo = this.handleDemo.bind(this);
    this.handleChange= this.handleChange.bind(this);
  }

  handleChange(e){
    this.setState({
      [name]: e.target.value
    })
  }


  handleLogin(){}

  handleSignUp(){}

  handleDemo(){
    this.setState({
      showSignUp: false, // turn off homepage
      showHomePage: true, // turn on map page
      showLogin: false,
    });
  }

  render() {
    const login = (
      <div className='container pageLayout'>
        <div className='title'>MELT</div>
        <div className='desc'>Mitigating Egotistical Lame Tyrants</div>
        <div className='login'>
        <Popup trigger={<button className="btn" onClick={(this.handleLogin)}>LOGIN</button>} modal>
            {close => (
            <div className="modal">
              <a className="close" onClick={close}>
                &times;
              </a>
              <div className="header"> LOGIN </div>
              <div className="content">
                {" "}
                <div className="form-container sign-up-container">
                  <form>
                    <input type="text" placeholder="Username" name="user" onChange={this.handleChange}/>  <br/>
                    <PasswordShowHide password={this.state.password} />
                    {/* <input type="text" placeholder="Password" name="password" onChange={this.handleChange}/>  <br/> */}
                    <br/>
                  </form>
                </div>
              </div>
              <div className="actions">
                <button
                  className="button"
                  onClick={() => {
                    this.handleDemo();
                    console.log("modal closed ");
                    close();
                  }}>
                  FINISH
            </button>
            </div>
          </div>
          )}
        </Popup>


          <Popup trigger={<button className="btn" onClick={(this.handleSignUp)}>SIGN UP</button>} modal>
            {close => (
            <div className="modal">
              <a className="close" onClick={close}>
                &times;
              </a>
              <div className="header"> SIGN UP </div>
              <div className="content">
                {" "}
                <div class="form-container sign-up-container">
                  <form>
                    Personal  <br/>
                    <input type="text" placeholder="Name" value=""/>  <br/>
                    <input type="email" placeholder="Email" value=""/>  <br/>
                    <input type="password" placeholder="Password" value=""/>  <br/>
                    <input type="password" placeholder="Confirm Password" value=""/>  <br/>
                    <br/>
                    Emergency Contact 1  <br/>
                    <input type="text" placeholder="Full Name" value=""/>  <br/>
                    <input type="text" placeholder="Phone Number" value=""/>  <br/>
                    <br/>
                    Emergency Contact 2  <br/>
                    <input type="text" placeholder="Full Name" value=""/>  <br/>
                    <input type="text" placeholder="Phone Number" value=""/>  <br/>
                  </form>
                </div>
              </div>
              <div className="actions">
                <button
                  className="button"
                  onClick={() => {
                    console.log("modal closed ");
                    close();
                  }}>
                  FINISH
            </button>
            </div>
          </div>
          )}
        </Popup>
        <button className="btn" onClick={this.handleDemo}>DEMO</button></div>
      </div>
    )

    const homePage = <App/>

    const {showSignUp, showHomePage, showLogin} = this.state;

    return (
      <div>
        {showLogin ? login : null}
        {/* {showLogin ? login : null}
        {showSignUp ? signUp : null} */}
        {showHomePage ? homePage : null}
      </div>

    );
  }
}

export default Login;
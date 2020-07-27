import React from 'react';
import App from './App'
import swal from '@sweetalert/with-react'

class Login extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showLogin: true,
      showHomePage: false,
    };

    this.handleLogin = this.handleLogin.bind(this);
  }


  handleLogin(){
    this.setState({
      showLogin: false, // turn off homepage
      showHomePage: true // turn on map page
    });
  }

  render() {
    const login = (
      <div className='container pageLayout'>
        <div className='title'>MELT</div>
        <div className='desc'>Mitigating Egotistical Lame Tyrants</div>
        <div className='login'><button className="btn" onClick={this.handleLogin}>DEMO</button></div>
      </div>
    )
    const homePage = <App/>

    const {showLogin, showHomePage} = this.state;
    return (
      <div>
        {showLogin ? login : null}
        {showHomePage ? homePage : null}
      </div>

    );
  }
}

export default Login;
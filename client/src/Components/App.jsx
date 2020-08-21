import React from 'react';
import fire from '../../../fire'
import Home from './Home'
import Login from './Login'


class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showSignUp: true,
      showLogin: true,
      showHomePage: false,
      user: null,
      password: '',
    };
    this.authListener = this.authListener.bind(this);
    this.handleDemo = this.handleDemo.bind(this);
  }


  componentDidMount() {
    this.authListener();
  }

  authListener(){
    fire.auth().onAuthStateChanged((user) => {
      if (user) {
        this.setState({ user });
      } else {
        this.setState({user: null});
      }
    })
  }

  handleDemo(){
    this.setState({
      showSignUp: false, // turn off homepage
      showHomePage: true, // turn on map page
      showLogin: false,
    });
  }


  render() {
    const homePage = <Home/>
    const loginPage = <Login/>

    const {showSignUp, showHomePage, showLogin} = this.state;

    return (
      <div>
        {this.state.user ? homePage : loginPage}
      </div>

    );
  }
}

export default App;
import React from 'react';
import fire from '../../../fire'
import firebase from 'firebase'
import StyledFirebaseAuth from 'react-firebaseui/StyledFirebaseAuth';
import Home from './Home'
import Login from './Login'

// Configure FirebaseUI.
const uiConfig = {
  // Popup signin flow rather than redirect flow.
  signInFlow: 'popup',
  // Redirect to /signedIn after sign in is successful. Alternatively you can provide a callbacks.signInSuccess function.
  signInSuccessUrl: '/signedIn',
  // We will display Google and Facebook as auth providers.
  signInOptions: [
    firebase.auth.GoogleAuthProvider.PROVIDER_ID
  ]
};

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
        <StyledFirebaseAuth uiConfig={uiConfig} firebaseAuth={firebase.auth()}/>
      </div>

    );
  }
}

export default App;
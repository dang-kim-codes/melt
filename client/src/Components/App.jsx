import React from 'react';
import fire from '../../../fire'
import Home from './Home'
import Login from './Login'

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      user: null,
      password: '',
    };
    this.authListener = this.authListener.bind(this);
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

  render() {
    const homePage = <Home/>
    const loginPage = <Login/>

    return (
      <div>
        {this.state.user ? homePage : loginPage}
      </div>

    );
  }
}

export default App;
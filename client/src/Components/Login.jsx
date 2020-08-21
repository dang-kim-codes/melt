import React from 'react';
import fire from '../../../fire';

class Login extends React.Component {

  signUp() {
    const email = document.querySelector('#email').value;
    const password = document.querySelector('#password').value;
    fire.auth().createUserWithEmailAndPassword(email, password)
      .then((u) => {
        console.log('Successfully Signed Up');
      })
      .catch((err) => {
        alert(err.toString());
      })
  }

  login() {
    const email = document.querySelector('#email').value;
    const password = document.querySelector('#password').value;
    fire.auth().signInWithEmailAndPassword(email, password)
      .then((u) => {
        console.log('Successfully Logged In');
      })
      .catch((err) => {
        alert(err.toString());
      })
  }

  render(){
    return (
      <div className='container pageLayout'>
        <div className='title'>MELT</div>
        <div className='desc'>Mitigating Egotistical Lame Tyrants</div>
        <div className='login'>
          <div>Email</div>
          <input id="email" placeholder="Enter email" type="text"></input>
        </div>

        <div>
          <div>Password</div>
          <input id="password" placeholder="Enter password" type="password"></input>
        </div>

        <button
        className='home-btn'
        onClick={this.login}
        >
          Login
        </button>

        <button
         className='home-btn'
        onClick={this.signUp}
        >
          Sign Up
        </button>
      </div>
    )
  }
}

export default Login;
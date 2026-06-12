import {Component} from 'react'
import {Redirect} from 'react-router-dom'
import Cookies from 'js-cookie'

import './index.css'

class LoginRoute extends Component {
  state = {
    username: '',
    password: '',
    isShowError: false,
    errorText: '',
  }

  onChnageUserName = event => {
    this.setState({username: event.target.value})
  }

  onChnagePassword = event => {
    this.setState({password: event.target.value})
  }

  onSuccess = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  onFailure = data => {
    this.setState({isShowError: true, errorText: data})
  }

  onSubmit = async event => {
    const {username, password} = this.state
    event.preventDefault()
    const url = 'https://apis.ccbp.in/login'
    const userDetails = {username, password}
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }

    const response = await fetch(url, options)
    const data = await response.json()
    if (response.ok === true) {
      this.onSuccess(data.jwt_token)
    } else {
      this.onFailure(data.error_msg)
    }
  }

  render() {
    const {username, password, isShowError, errorText} = this.state
    const jwtToken = Cookies.get('jwt_token')
    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }
    return (
      <div className="main-container">
        <img
          className="image"
          src="https://res.cloudinary.com/dadzmnign/image/upload/v1779190265/Rectangle_1467_fqbms2.png"
          alt="login website logo"
        />
        <img
          className="logo-sm"
          alt="website login"
          src="https://res.cloudinary.com/dadzmnign/image/upload/v1779190419/Group_7731_euvadk.png"
        />
        <div className="form-details-container">
          <form className="form-container" onSubmit={this.onSubmit}>
            <img
              className="logo"
              alt="website login"
              src="https://res.cloudinary.com/dadzmnign/image/upload/v1779190419/Group_7731_euvadk.png"
            />
            <div className="input-container">
              <label htmlFor="username" className="label">
                Username*
              </label>
              <input
                id="username"
                className="input"
                type="text"
                placeholder="enter your name"
                onChange={this.onChnageUserName}
                value={username}
              />
            </div>
            <div className="input-container">
              <label className="label" htmlFor="password">
                Password*
              </label>
              <input
                id="password"
                className="input"
                type="password"
                placeholder="enter Password"
                onChange={this.onChnagePassword}
                value={password}
              />
            </div>
            {isShowError && <p className="error-para">{errorText}</p>}
            <button className="button" type="submit">
              Login
            </button>
          </form>
        </div>
      </div>
    )
  }
}

export default LoginRoute

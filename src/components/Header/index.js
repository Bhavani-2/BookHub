import {useState} from 'react'
import {Link, withRouter} from 'react-router-dom'
import {IoReorderThree} from 'react-icons/io5'
import {IoMdCloseCircle} from 'react-icons/io'

import Cookies from 'js-cookie'

import './index.css'

const Header = props => {
  const [isToogel, setToggle] = useState(false)

  const onClickToggle = () => {
    setToggle(prev => !prev)
  }
  const onClickLogout = () => {
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  const onClickCircle = () => {
    setToggle(prev => !prev)
    const {history} = props
    Cookies.remove('jwt_token')
    history.replace('/login')
  }

  return (
    <>
      <nav className="header-container">
        <div>
          <Link to="/">
            <>
              <img
                src="https://res.cloudinary.com/dadzmnign/image/upload/v1779190419/Group_7731_euvadk.png"
                className="header-logo"
                alt="website logo"
              />
            </>
          </Link>
        </div>

        <ul className="nav-items-container">
          <li className="item-para">
            <Link className="link" to="/">
              Home
            </Link>
          </li>

          <li className="item-para">
            <Link className="link" to="/shelf">
              Bookshelves
            </Link>
          </li>

          <li className="item-para">
            <button
              type="button"
              onClick={onClickLogout}
              className="logout-button"
            >
              Logout
            </button>
          </li>
        </ul>
        <button type="button" onClick={onClickToggle} className="threelines">
          <IoReorderThree className="three-icon" />
        </button>
      </nav>
      {isToogel && (
        <ul className="nav-items-sm-container">
          <li className="item-para">
            <Link className="link" to="/">
              Home
            </Link>
          </li>

          <li className="item-para">
            <Link className="link" to="/shelf">
              Bookshelves
            </Link>
          </li>
          <li className="item-para">
            <button
              type="button"
              onClick={onClickCircle}
              className="logout-button"
            >
              <IoMdCloseCircle />
            </button>
          </li>
        </ul>
      )}
    </>
  )
}

export default withRouter(Header)

import {Component} from 'react'
import {Link} from 'react-router-dom'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {FaGoogle, FaInstagram, FaTwitter, FaYoutube} from 'react-icons/fa'
import Header from '../Header'
import ReactSlick from '../ReactSlick'
import './index.css'

const apiConst = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  loading: 'LOADING',
  failure: 'FAILURE',
}

class Home extends Component {
  state = {
    apiStatus: apiConst.initial,
    data: [],
  }

  componentDidMount() {
    this.getData()
  }

  getData = async () => {
    this.setState({apiStatus: apiConst.loading})
    const jwtToken = Cookies.get('jwt_token')
    const url = 'https://apis.ccbp.in/book-hub/top-rated-books'
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options)
    if (response.ok === true) {
      const data = await response.json()
      const formatedData = data.books.map(each => ({
        authorName: each.author_name,
        coverPic: each.cover_pic,
        id: each.id,
        title: each.title,
      }))
      this.setState({data: formatedData, apiStatus: apiConst.success})
    } else {
      this.setState({apiStatus: apiConst.failure})
    }
  }

  onClickRetry = () => {
    this.getData()
  }

  renderSuccessView = () => {
    const {data} = this.state
    return <ReactSlick data={data} onClickRetry={this.onClickRetry} />
  }

  renderLoadingView = () => (
    <div className="loader-container" testid="loader">
      <Loader type="TailSpin" color="#0284C7" height={50} width={50} />
    </div>
  )

  renderFailureView = () => (
    <div className="failur-container">
      <img
        alt="failure view"
        className="failure-img"
        src="https://res.cloudinary.com/dadzmnign/image/upload/v1779190705/Group_7522_r47ppm.png"
      />
      <p className="failure-para">Something went wrong, Please try again.</p>
      <button type="button" onClick={this.getData} className="failure-button">
        Try Again
      </button>
    </div>
  )

  renderItem = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiConst.loading:
        return this.renderLoadingView()

      case apiConst.success:
        return this.renderSuccessView()

      case apiConst.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    return (
      <div className="home-header-container">
        <Header />
        <div className="home-container">
          <div className="home-inner-container">
            <div>
              <h1 className="heading">Find Your Next Favorite Books?</h1>
              <p className="para">
                You are in the right place. Tell us what titles or genres you
                have enjoyed in the past, and we will give you surprisingly
                insightful recommendations.
              </p>
              <Link to="/shelf">
                <button type="button" className="slick-item-button-sm">
                  Find Books
                </button>
              </Link>
            </div>
            {this.renderItem()}
          </div>
          <div className="icon-contact-us-container">
            <div className="icon-container">
              <FaGoogle className="handlers-icon" />
              <FaTwitter className="handlers-icon" />
              <FaInstagram className="handlers-icon" />
              <FaYoutube className="handlers-icon" />
            </div>
            <p className="contact-us">Contact Us</p>
          </div>
        </div>
      </div>
    )
  }
}

export default Home

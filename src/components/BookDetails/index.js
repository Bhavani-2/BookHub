import {Component} from 'react'
import Cookies from 'js-cookie'
import Loader from 'react-loader-spinner'
import {BsFillStarFill} from 'react-icons/bs'
import {FaGoogle, FaInstagram, FaTwitter, FaYoutube} from 'react-icons/fa'
import Header from '../Header'
import './index.css'

const apiConst = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  loading: 'Loading',
  failure: 'FAILURE',
}

class BookDetails extends Component {
  state = {
    data: {},
    apiStatu: apiConst.initial,
  }

  componentDidMount() {
    this.getDetails()
  }

  getDetails = async () => {
    this.setState({apiStatu: apiConst.loading})
    const {match} = this.props
    const {params} = match
    const {id} = params
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/book-hub/books/${id}`

    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options)
    if (response.ok === true) {
      const data = await response.json()
      const formattedData = {
        aboutAuthor: data.book_details.about_author,
        aboutBook: data.book_details.about_book,
        authorName: data.book_details.author_name,
        coverPic: data.book_details.cover_pic,
        id: data.book_details.id,
        rating: data.book_details.rating,
        readStatus: data.book_details.read_status,
        title: data.book_details.title,
      }

      this.setState({data: formattedData, apiStatu: apiConst.success})
    } else {
      this.setState({apiStatu: apiConst.failure})
    }
  }

  renderItem = () => {
    const {apiStatu} = this.state

    switch (apiStatu) {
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

  renderSuccessView = () => {
    const {data} = this.state
    const {
      aboutAuthor,
      aboutBook,
      rating,
      readStatus,
      title,
      coverPic,
      authorName,
    } = data
    return (
      <div className="details-icons-main-container">
        <div className="bookdetails-container">
          <div className="img-details-container">
            <img className="book-details-img" alt={title} src={coverPic} />
            <div className="details-container">
              <h1 className="book-detail-title">{title}</h1>
              <p className="book-details-author-name">{authorName}</p>
              <div className="rating-container">
                <p className="details-avg-para">Avg Rating</p>
                <BsFillStarFill className="detail-icon" />
                <p className="detial-rating">{rating}</p>
              </div>
              <div className="detail-status-container">
                <p className="detail-status-para">Status: </p>
                <p className="details-read-status-para"> {readStatus}</p>
              </div>
            </div>
          </div>
          <hr className="hr-line" />
          <div className="details-author-book-container">
            <h1 className="about-heading">About Author</h1>
            <p className="about-para">{aboutAuthor}</p>
          </div>
          <div className="details-author-book-container">
            <h1 className="about-heading">About Book</h1>
            <p className="about-para">{aboutBook}</p>
          </div>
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
    )
  }

  renderFailureView = () => (
    <div className="failur-container">
      <img
        alt="failure view"
        className="failure-img"
        src="https://res.cloudinary.com/dadzmnign/image/upload/v1779190705/Group_7522_r47ppm.png"
      />
      <p className="failure-para">Something went wrong, Please try again.</p>
      <button
        type="button"
        onClick={this.getDetails}
        className="failure-button"
      >
        Try Again
      </button>
    </div>
  )

  renderLoadingView = () => (
    <div className="loader-container" testid="loader">
      <Loader type="TailSpin" color="#0284C7" height={50} width={50} />
    </div>
  )

  render() {
    return (
      <>
        <Header />
        <div>{this.renderItem()}</div>
      </>
    )
  }
}

export default BookDetails

import {Component} from 'react'
import {BsSearch} from 'react-icons/bs'
import {FaGoogle, FaInstagram, FaTwitter, FaYoutube} from 'react-icons/fa'
import Loader from 'react-loader-spinner'
import Cookies from 'js-cookie'
import Header from '../Header'
import BookShelfList from '../BookShelfList'
import Books from '../Books'

import './index.css'

const apiConst = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  loading: 'Loading',
  failure: 'FAILURE',
}

const bookshelvesList = [
  {
    id: '22526c8e-680e-4419-a041-b05cc239ece4',
    value: 'ALL',
    label: 'All',
  },
  {
    id: '37e09397-fab2-46f4-9b9a-66b2324b2e22',
    value: 'READ',
    label: 'Read',
  },
  {
    id: '2ab42512-3d05-4fba-8191-5122175b154e',
    value: 'CURRENTLY_READING',
    label: 'Currently Reading',
  },
  {
    id: '361d5fd4-9ea1-4e0c-bd47-da2682a5b7c8',
    value: 'WANT_TO_READ',
    label: 'Want to Read',
  },
]

class BookShelves extends Component {
  state = {
    searchInput: '',
    data: [],
    shelName: bookshelvesList[0].value,
    isActive: bookshelvesList[0].value,
    apiStatu: apiConst.initial,
  }

  componentDidMount() {
    this.getBookData()
  }

  getBookData = async () => {
    this.setState({apiStatu: apiConst.loading})
    const {shelName, searchInput} = this.state
    const jwtToken = Cookies.get('jwt_token')
    const url = `https://apis.ccbp.in/book-hub/books?shelf=${shelName}&search=${searchInput}`
    const options = {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${jwtToken}`,
      },
    }
    const response = await fetch(url, options)
    if (response.ok === true) {
      const data = await response.json()

      const formattedData = data.books.map(each => ({
        authorName: each.author_name,
        coverPic: each.cover_pic,
        id: each.id,
        rating: each.rating,
        readStatus: each.read_status,
        title: each.title,
      }))

      this.setState({data: formattedData, apiStatu: apiConst.success})
    } else {
      this.setState({apiStatu: apiConst.failure})
    }
  }

  onClickName = value => {
    this.setState({shelName: value, isActive: value}, this.getBookData)
  }

  onChangeSearch = event => {
    this.setState({searchInput: event.target.value})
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
        onClick={this.getBookData}
        className="failure-button"
      >
        Try Again
      </button>
    </div>
  )

  renderSuccessView = () => {
    const {data, searchInput} = this.state
    return (
      <>
        {data.length > 0 ? (
          <>
            <ul className="Books-unorder">
              {data.map(each => (
                <Books details={each} key={each.id} />
              ))}
            </ul>
            <div className="icon-contact-us-container">
              <div className="icon-container">
                <FaGoogle className="handlers-icon" />
                <FaTwitter className="handlers-icon" />
                <FaInstagram className="handlers-icon" />
                <FaYoutube className="handlers-icon" />
              </div>
              <p className="contact-us">Contact Us</p>
            </div>
          </>
        ) : (
          <div className="nosearch-container">
            <img
              alt="no books"
              src="https://res.cloudinary.com/dadzmnign/image/upload/v1779190603/Asset_1_1_glqtah.png"
              className="no-serach-image"
            />
            <p className="no-search-para">
              Your search for {searchInput} did not find any matches.
            </p>
          </div>
        )}
      </>
    )
  }

  renderLoadingView = () => (
    <div className="loader-container" testid="loader">
      <Loader type="TailSpin" color="#0284C7" height={50} width={50} />
    </div>
  )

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

  onClickIcon = () => {
    this.getBookData()
  }

  render() {
    const {searchInput, isActive, shelName} = this.state
    const name = bookshelvesList.filter(each => each.value === shelName)

    return (
      <div className="header-shelevs-container">
        <Header />
        <div className="shelevs-menu-container">
          <div className="shelevs-menu-inner-container">
            <div className="search-heading-container-sm">
              <div className="search-contaner">
                <input
                  onChange={this.onChangeSearch}
                  type="search"
                  className="search-input"
                  placeholder="Search"
                  value={searchInput}
                />
                <button
                  testid="searchButton"
                  type="button"
                  onClick={this.onClickIcon}
                  className="icon-button"
                >
                  <BsSearch />
                </button>
              </div>
            </div>
            <div className="menu-container">
              <h1 className="menu-title">BookShelves</h1>
              <ul className="unorder">
                {bookshelvesList.map(each => (
                  <BookShelfList
                    details={each}
                    key={each.id}
                    onClickName={this.onClickName}
                    isActive={isActive}
                  />
                ))}
              </ul>
            </div>
            <div className="shelf-container">
              <div className="search-heading-container">
                <h1 className="shelf-heading-container">
                  {name[0].label} Books
                </h1>
                <div className="search-contaner">
                  <input
                    onChange={this.onChangeSearch}
                    type="search"
                    className="search-input"
                    placeholder="Search"
                    value={searchInput}
                  />
                  <button
                    type="button"
                    onClick={this.onClickIcon}
                    className="icon-button"
                    testid="searchButton"
                  >
                    <BsSearch />
                  </button>
                </div>
              </div>
              {this.renderItem()}
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default BookShelves

/*


*/

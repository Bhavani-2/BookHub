import {Link} from 'react-router-dom'
import {BsFillStarFill} from 'react-icons/bs'
import './index.css'

const Books = props => {
  const {details} = props

  const {authorName, coverPic, id, rating, readStatus, title} = details
  return (
    <li className="book-list">
      <Link className="link" to={`/books/${id}`}>
        <img className="book-cover-pic" alt={title} src={coverPic} />
        <div className="book-details-container">
          <h1 className="book-title">{title}</h1>
          <p className="book-author-name">{authorName}</p>
          <div className="rating-container">
            <p className="avg-para">Avg Rating</p>
            <BsFillStarFill className="icon" />
            <p className="rating">{rating}</p>
          </div>
          <div className="status-container">
            <p className="status-para">Status: </p>
            <p className="read-status-para">{readStatus}</p>
          </div>
        </div>
      </Link>
    </li>
  )
}

export default Books

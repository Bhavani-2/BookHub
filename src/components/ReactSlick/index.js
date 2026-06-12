import {Component} from 'react'
import {Link} from 'react-router-dom'
import Slider from 'react-slick'

/* Add css to your project */
import './index.css'

/* const companyLogosData = [
  {
    id: 'd14af630-5d22-4bfb-85dd-bb507b139b82',
    companyLogoUrl:
      'https://res.cloudinary.com/dadzmnign/image/upload/v1780902600/dae46beb81232033b45aa85d1acc427dbb8a8633_dcgtes.jpg',
  },
  {
    id: '0a932287-8002-4fc8-95d1-8cbed3224e37',
    companyLogoUrl:
      'https://res.cloudinary.com/dadzmnign/image/upload/v1780902612/b8270251898e2d69ca2c296c7d302bf56b410e7b_lciwrc.jpg',
  },
  {
    id: '8211ce0c-d7dc-4d2b-8468-5e48ad9ae985',
    companyLogoUrl:
      'https://res.cloudinary.com/dadzmnign/image/upload/v1780902620/a5cb9b651ab04f8c8438aa0cb288f8a40d128318_ik9qdt.jpg',
  },
  {
    id: 'd14af630-5d22-4bfb-85dd-bb507b139b83',
    companyLogoUrl:
      'https://res.cloudinary.com/dadzmnign/image/upload/v1780903960/572d611d3fba3ca832b57b92306f4ae1d69eca3c_aa6jtc.jpg',
  },
  {
    id: '0a932287-8002-4fc8-95d1-8cbed3224e38',
    companyLogoUrl:
      'https://res.cloudinary.com/dadzmnign/image/upload/v1780902612/b8270251898e2d69ca2c296c7d302bf56b410e7b_lciwrc.jpg',
  },
  {
    id: '8211ce0c-d7dc-4d2b-8468-5e48ad9ae986',
    companyLogoUrl:
      'https://res.cloudinary.com/dadzmnign/image/upload/v1780902620/a5cb9b651ab04f8c8438aa0cb288f8a40d128318_ik9qdt.jpg',
  },
] */

const settings = {
  dots: false,
  infinite: false,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 600,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      },
    },
  ],
}

class ReactSlick extends Component {
  renderSlider = () => {
    const {data} = this.props

    const onTryAgain = () => {
      const {onClickRetry} = this.props
      onClickRetry()
    }
    return (
      <>
        {data.length > 0 ? (
          <Slider {...settings}>
            {data.map(eachLogo => {
              const {id, authorName, coverPic, title} = eachLogo
              return (
                <Link key={id} className="link" to={`/books/${id}`}>
                  <div className="slick-item" key={id}>
                    <img className="logo-image" src={coverPic} alt={title} />
                    <div className="slick-item-autor-title-container">
                      <h1 className="title">{title}</h1>
                      <p className="author">{authorName}</p>
                    </div>
                  </div>
                </Link>
              )
            })}
          </Slider>
        ) : (
          <div className="failur-container">
            <img
              alt="failure view"
              className="failure-img"
              src="https://res.cloudinary.com/dadzmnign/image/upload/v1779190705/Group_7522_r47ppm.png"
            />
            <p className="failure-para">
              Something went wrong, Please try again.
            </p>
            <button
              type="button"
              onClick={onTryAgain}
              className="failure-button"
            >
              Try Again
            </button>
          </div>
        )}
      </>
    )
  }

  render() {
    return (
      <div className="react-slick-main-container">
        <div className="slick-item-container">
          <h1 className="slick-item-heading">Top Rated Books</h1>
          <Link to="/shelf">
            <button type="button" className="slick-item-button">
              Find Books
            </button>
          </Link>
        </div>
        <div className="slick-container">{this.renderSlider()}</div>
      </div>
    )
  }
}

export default ReactSlick

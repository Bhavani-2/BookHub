import './index.css'

const BookShelfList = props => {
  const {details, onClickName, isActive} = props
  const {value, label} = details
  const onClickValue = () => {
    onClickName(value)
  }
  const color = isActive === value ? 'change-color' : 'menu-button'
  return (
    <li className="list">
      <button type="button" onClick={onClickValue} className={color}>
        {label}
      </button>
    </li>
  )
}

export default BookShelfList

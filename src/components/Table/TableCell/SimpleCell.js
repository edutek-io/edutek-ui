import PropTypes from 'prop-types'

const SimpleCell = ({ className, data, children }) => {
  return (
    <div className={className}>
      {data}
      {children}
    </div>
  )
}

SimpleCell.propTypes = {
  className: PropTypes.string,
  data: PropTypes.any,
}

export default SimpleCell

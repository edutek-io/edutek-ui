import React from 'react'
import classnames from 'classnames'

export default function ButtonGradient({ children, className, angle = "to bottom", colors = ['#2EB9F2', '#009ADA'], ...rest }) {
  return (
    <button
      style={{
        backgroundImage: `linear-gradient(${angle}, ${colors.join(',')})`,
      }}
      className={classnames("text-white text-lg", className)}
      {...rest}
    >
      {children}
    </button>
  )
}

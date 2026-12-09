import React from 'react'
import classnames from 'classnames'

const Badge = ({ className, rounded = 'xl', color, backgroundColor, text, ...rest }) => {
    return (
        <span
            {...rest}
            className={classnames('py-1 px-2', rounded === true ? 'rounded' : `rounded-${rounded}`, className)}
            style={{
                backgroundColor: backgroundColor,
                color: color
            }}
        >
            {text}
        </span>
    )
}

export default Badge
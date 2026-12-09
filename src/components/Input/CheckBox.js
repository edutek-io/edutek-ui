import React, { useState } from 'react'
import PropTypes from 'prop-types';
import classNames from 'classnames';

export default function CheckBox({ className, checked, border = 'black', onChange, label, id, ...rest }) {
    const [value, setValue] = useState(false)
    const [isChecked, setIsChecked] = useState(checked)
    return (
        <div className={classNames("flex items-center", className)}>
            <input
                {...rest}
                id={id}
                type="checkbox"
                onChange={(e) => {
                    onChange(e.target.checked)
                    setValue(e.target.value)
                    setIsChecked()
                }}
                checked={isChecked}
                value={value}
                className={classNames("mr-2 w-5 h-5", {
                    "border-black": border === 'black',
                    "border-[#d8d6de]": border === 'gray',
                })}
            />
            <label htmlFor={id} className="text-sm-md text-gray1">{label}</label>
        </div>
    )
}

CheckBox.propTypes = {
    id: PropTypes.string.isRequired,
    className: PropTypes.string,
    checked: PropTypes.bool,
    onChange: PropTypes.func,
    label: PropTypes.string,
}

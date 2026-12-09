import React from 'react'
import classnames from 'classnames'
import PropTypes from 'prop-types';

const InputGroup = ({ className, content, border = 'white', size, color = 'white', id, label, invalid, messageError, ...rest }) => {
    return (
        <>
            {label && <label className="mb-1 text-gray1 text-sm-md" htmlFor={id}>{label}</label>}
            <div className={classnames('flex flex-col overflow-hidden', className)}>
                <div className={classnames("flex items-center flex-wrap")}>
                    <input
                        {...rest}
                        style={{
                            borderColor: invalid && "rgb(239, 68, 68)"
                        }}
                        id={id}
                        className={classnames('p-2 border border-r-0 rounded-l-md bg-transparent outline-0 flex-3', {
                            "border-white": border === 'white',
                            "border-[#d8d6de]": border === 'gray',
                            "text-gray": color === 'gray',
                            "text-white": color === 'white',
                            "text-md": size === 'md',
                            'text-sm-md': size === 'sm-md',
                            'text-sm': size === 'sm'
                        })}
                    />
                    <div className={classnames('flex-1 border rounded-r-md h-full flex justify-center items-center', {
                        "border-white": border === 'white',
                        "border-[#d8d6de]": border === 'gray',
                        "text-gray": color === 'gray',
                        "text-white": color === 'white',
                        "text-md": size === 'md',
                        'text-sm-md': size === 'sm-md',
                        'text-sm': size === 'sm'
                    })}
                        style={{
                            borderColor: invalid && "rgb(239, 68, 68)"
                        }}
                    >
                        {content}
                    </div>
                </div>
                {
                    messageError && <p className="text-sm text-danger mt-0.5">{messageError}</p>
                }
            </div>
        </>
    )
}

export default InputGroup

InputGroup.propTypes = {
    className: PropTypes.string,
    content: PropTypes.string,
    border: PropTypes.string,
    id: PropTypes.string,
    size: PropTypes.string,
    color: PropTypes.string,
    label: PropTypes.string,
}



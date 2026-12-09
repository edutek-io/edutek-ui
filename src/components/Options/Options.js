import React from 'react'
import PropTypes from 'prop-types'
import { Trash2, Edit } from 'react-feather'

export default function Options({ onEdit, onDelete }) {
    return (
        <div className="flex items-center w-full justify-center">
            {
                onEdit ? (
                    <div className="cursor-pointer flex justify-center mx-1" onClick={onEdit}>
                        <div className="w-8 h-8 flex justify-center items-center rounded-full bg-transparent hover:bg-primary text-gray1 hover:text-white transition-all ease-in duration-100">
                            <Edit size="1.3rem" />
                        </div>
                    </div>
                ) : null
            }
            {
                onDelete && (
                    <div className="cursor-pointer flex justify-center mx-1" onClick={onDelete}>
                        <div className="w-8 h-8 flex justify-center items-center rounded-full bg-transparent hover:bg-primary text-gray1 hover:text-white transition-all ease-in duration-100">
                            <Trash2 size="1.3rem" />
                        </div>
                    </div>
                )
            }
        </div>
    )
}

Options.propTypes = {
    onEdit: PropTypes.func,
    onDelete: PropTypes.func,
};

Options.defaultProps = {
    onEdit: '',
    onDelete: '',
}
import React from 'react'
import Modal from './Modal'
import ModalTitle from './ModalTitle'
import PropTypes from 'prop-types'

export default function ModalConfirm({ open, toggle, onCancel, onConfirm, title, content }) {
    return (
        <Modal open={open} onClose={toggle} showButtonClose={false} className="w-full bg-white overflow-hidden" size="sm">
            <ModalTitle onClose={toggle}>
                <p className="text-gray1">
                    {title}
                </p>
            </ModalTitle>
            <div className="py-8 border border-gray2">
                <p className="text-gray1 text-center">
                    {content}
                </p>
            </div>
            <div className="flex items-center justify-end py-3 px-8">
                <button
                    className="px-8 py-2 mr-4 rounded-lg bg-primary text-white"
                    onClick={onCancel}
                >
                    Hủy
                </button>
                <button
                    className="px-8 py-2 rounded-lg bg-primary text-white"
                    onClick={onConfirm}
                >
                    Xóa
                </button>
            </div>
        </Modal>
    )
}

ModalConfirm.propTypes = {
    open: PropTypes.bool.isRequired,
    toggle: PropTypes.func.isRequired,
    onCancel: PropTypes.func.isRequired,
    onConfirm: PropTypes.func.isRequired,
    title: PropTypes.string
}

ModalConfirm.defaultProps = {
    open: false,
    toggle: () => { },
    onCancel: () => { },
    onConfirm: () => { },
    title: ''
}
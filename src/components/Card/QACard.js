import React from 'react'
import PropTypes from 'prop-types'; 
import classNames from 'classnames';
export default function QACard({ question, answer, className }) {
  return (
    <div className={classNames("pt-12 pb-10 pl-10 pr-12 rounded-md border-gray3 border text-gray1 float-left mb-10", className)}>
      <p className="font-bold text-3xl">
        {question}
      </p>
      <p className="text-lg mt-2 text-gray1">
        {answer}
      </p>
    </div>
  )
}

QACard.propTypes = {
  question: PropTypes.string.isRequired,
  answer: PropTypes.string.isRequired,
  className: PropTypes.string,
};

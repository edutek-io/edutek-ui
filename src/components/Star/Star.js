import React from 'react'
import classnames from 'classnames'
import { FaStarHalfAlt, FaStar, FaRegStar } from "react-icons/fa";


export default function Star({ numberStar = 5, className, size = "md"}) {

  var decimalStr = 0
  var remainStar = 0

  if(!Number.isInteger(numberStar)) {
    decimalStr = numberStar.toString().split('.')[1]
  }

  if(decimalStr) {
    remainStar = 5 - Math.floor(numberStar) - 1
  } else {
    remainStar = 5 - Math.floor(numberStar)
  }
  numberStar = Math.floor(numberStar)
  return (
    <div
    className={classnames(
     {'text-2xl': size === '2xl'},
     {'text-xl': size === 'xl'},
     {'text-md': size === 'md'},
     {'text-lg': size === 'lg'},
     "flex items-center text-primary"
    )}
    >

      {
        Array(numberStar).fill(<FaStar size={22} />)
      }
      {
        decimalStr ? <FaStarHalfAlt size={22} /> : null
      }
      {
        Array(remainStar).fill(<FaRegStar size={22} />)
      }

    </div>
  )
}

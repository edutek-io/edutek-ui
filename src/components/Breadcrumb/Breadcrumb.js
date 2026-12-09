import React from 'react'
import classnames from 'classnames'
import Link from 'next/link'
import { ChevronRight } from 'react-feather'

export default function Breadcrumb({ data }) {
  return (
    <div className="flex items-center">
      {data.map((item, index) => {
        return (
          <div className="mr-2 flex items-center" key={index}>
            <Link
              href={{
                pathname: item.link,
              }}
            >
              <a className={classnames('mr-2 sm:text-2xl text-gray1 hover:text-primary transition-all ease-in duration-200', { 'font-bold text-gray1 hover:text-gray1': item.active })}>
                {item.text}
              </a>
            </Link>
            {!item.active && <ChevronRight className="sm:text-lg" />}
          </div>
        )
      })}
    </div>
  )
}

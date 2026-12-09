import React, { useMemo } from 'react'
import TablePagination from '../Pagination/TablePagination'
import PropTypes from 'prop-types'
import { HiOutlineDocumentSearch } from 'react-icons/hi'
import classNames from 'classnames'
import SpinnerLoading from '../SpinnerLoading'

const Table = ({
  isLoading,
  data,
  tableColumns,
  headCellsClassName,
  bodyCellsClassName,
  tableClassName,
  totalPage,
  currentPage,
  totalItems,
  onChangePage,
}) => {
  return (
    <>
      <div className="overflow-x-auto overflow-y-visible">
        <table className={classNames(tableClassName, 'min-h-[46px] min-w-full')}>
          <thead>
            <tr>
              {
                // Loop over the header rows
                tableColumns?.map((item, i) => (
                  // Apply the header row props
                  <th key={i} scope="col" className={`whitespace-nowrap p-4 ${headCellsClassName || ''} ${item.HeaderItemClassName || ''}`}>
                    {item.Header}
                  </th>
                ))
              }
            </tr>
          </thead>
          {data?.map((item) => (
            <tr key={item._id}>
              {tableColumns.map((colum, i) => (
                <td key={i} className={`whitespace-nowrap p-4 ${bodyCellsClassName || ''}`}>
                  {colum.Cell(item)}
                </td>
              ))}
            </tr>
          ))}
          {
            // Table rows is loading
            isLoading && (
              <tbody className="relative">
                <tr>
                  <td colSpan={tableColumns.length}>
                    <div className={`bg-black-3-90%  z-1 my-5 flex h-full w-full items-center justify-center`}>
                      <SpinnerLoading className="h-8 text-primary" />
                    </div>
                  </td>
                </tr>
              </tbody>
            )
          }
          {
            // Table no data
            !isLoading && data?.length === 0 && (
              <tbody>
                <tr>
                  <td colSpan={tableColumns.length}>
                    <div className={`flex w-full items-center justify-center py-4 text-center ${bodyCellsClassName}`}>
                      <HiOutlineDocumentSearch size={'2rem'} className="mr-2" />
                      Không tìm thấy dữ liệu
                    </div>
                  </td>
                </tr>
              </tbody>
            )
          }
        </table>
      </div>
      <TablePagination
        pageCount={totalPage}
        onChangePage={onChangePage}
        currentPage={currentPage}
        totalItems={totalItems}
      />
    </>
  )
}

Table.propTypes = {
  isLoading: PropTypes.bool,
  data: PropTypes.array.isRequired,
  columns: PropTypes.array.isRequired,
  headCellsClassName: PropTypes.string,
  bodyCellsClassName: PropTypes.string,
  tableClassName: PropTypes.string,
  totalPage: PropTypes.number,
  currentPage: PropTypes.number,
  totalItems: PropTypes.number,
  onChangePage: PropTypes.func,
}

Table.defaultProps = {
  isLoading: false,
  data: [],
  columns: [],
  headCellsClassName: '',
  bodyCellsClassName: '',
  tableClassName: '',
  totalPage: 0,
  currentPage: 0,
  totalItems: 0,
  onChangePage: () => { },
}

export default Table

import React from 'react';
import { Table } from 'antd';
import TableSkeleton from './TableSkeleton';
import { noData } from '../../../utils/helpers';


const CustomTable = ({
  columns,
  dataSource,
  scroll = { x: 1000, y: 6 * 49 },
  rowKey = "id",
  expandable = false,
  loading,
  //pagination
  pageExist = true,
  totalData,
  lastPage,
  currentPage,
  setCurrentPage,
  pageSize,
  setPageSize,
  ...rest
}) => {

  return (
    <>
      {(loading) ? (
        <TableSkeleton />
      ) : (
        <Table
          columns={expandable ? columns : columns.map((val) => ({
            ...val,
            align: 'center',
            render: val.render || ((value) => noData(value)),
          }))}
          size="small"
          virtual
          scroll={{
            ...scroll,
            // y: '90vh'
          }}
          dataSource={dataSource}
          rowKey={rowKey}
          pagination={pageExist ? {
            size: 'large',
            position: ['bottomCenter'],
            showSizeChanger: true,
            current: currentPage,
            total: totalData,
            pageSize: pageSize,
            onChange: (page, pageSize) => {
              setPageSize(pageSize);
              setCurrentPage(page);
            },
          } : false}
          expandable={expandable}
          {...rest}
        />
      )}
    </>
  );
};

export default CustomTable;

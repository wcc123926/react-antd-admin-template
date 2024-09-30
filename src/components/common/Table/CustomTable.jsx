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
  pagination = {
    size: 'large',
    showSizeChanger: true,
  },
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
          scroll={scroll}
          dataSource={dataSource}
          rowKey={rowKey}
          pagination={pagination}
          expandable={expandable}
          {...rest}
        />
      )}
    </>
  );
};

export default CustomTable;

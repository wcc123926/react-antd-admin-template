import React from 'react';
import { Table } from 'antd';


const CustomTable = ({
    columns,
    dataSource,
    scroll = { x: 1000, y: 600 },
    rowKey = "id"
}) => {

    return (
        <Table
            columns={columns.map((val) => ({
                ...val,
                align: 'center',
                render: val.render || ((value) => value ?? 'N/A'),
            }))}
            size="small"
            virtual
            scroll={scroll}
            dataSource={dataSource}
            rowKey={rowKey}
            pagination={{
                size: 'large',
                showSizeChanger: true,
                // onChange: (page, pageSize) => {
                //     setCurrentPage && setCurrentPage(page);
                //     setPageSize && setPageSize(pageSize);
                // },
            }}
            expandable={{
                expandedRowRender: (record) => (
                    <p style={{ margin: 0 }}>
                        {record.detail}
                    </p>
                ),
            }}
        />
    );
};

export default CustomTable;

import { theme } from 'antd';
import './tableSkeleton.css';
import React from 'react';

const TableSkeleton = () => {
    const {
        token: { colorBgContainer, colorBorder, colorBgLayout, borderRadiusLG },
    } = theme.useToken();

    return (
        <div
            style={{
                backgroundColor: colorBgContainer,
                borderColor: colorBorder,
            }}
            className="w-full p-4 border-t"
        >
            <div className='overflow-hidden'>
                <table className="table-auto w-full rounded-lg -hidden">
                    <thead >
                        <tr>
                            {Array(10)
                                .fill("")
                                .map((_, index) => (
                                    <th key={index} className="p-3"
                                        style={{
                                            height: '20px',
                                            width: '150px',
                                            backgroundColor: colorBgLayout,
                                        }}
                                    >
                                        <div
                                            style={{
                                                height: '20px',
                                                width: '150px',
                                                backgroundColor: colorBgLayout,
                                                borderRadius: borderRadiusLG,
                                            }}
                                        />
                                    </th>
                                ))}
                        </tr>
                    </thead>
                    <tbody>
                        {Array(5)
                            .fill("")
                            .map((_, rowIndex) => (
                                <tr key={rowIndex}>
                                    {Array(10)
                                        .fill("")
                                        .map((_, colIndex) => (
                                            <td key={colIndex} className="p-3">
                                                <div
                                                    className="shimmer"
                                                    style={{
                                                        height: '20px',
                                                        width: '150px',
                                                        backgroundColor: colorBgLayout,
                                                        borderRadius: borderRadiusLG,
                                                    }}
                                                />
                                            </td>
                                        ))}
                                </tr>
                            ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TableSkeleton;

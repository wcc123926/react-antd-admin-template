import React from 'react';
import { Drawer, Form, Space, Select, Row, Col, InputNumber, theme, Layout, Typography, Divider, Card, Descriptions, Empty } from 'antd';
import { ButtonElm } from '../../components';
import { useTicketCatDropApi } from '../../apis/dropdownApi';
import { useAddTicketApi } from '../../apis/ticketManageApi';
import { DeleteOutlined } from '@ant-design/icons';
import { upperFirst } from '../../utils/helpers';
const { Text } = Typography;


const AddTicketsForEvent = ({
    openAdd,
    setOpenAdd,
    ticketList,
    setTicketList,
    fromEvent = false,
    formEvent
}) => {

    const [form] = Form.useForm();

    const {
        token: {
            colorBgContainer,
            colorBgContainerSecondary,
            colorBorderSecondary,
            borderRadiusLG,
            boxShadowTertiary,
            padding,

        },
    } = theme.useToken();


    const { data: ticketCatDrop } = useTicketCatDropApi(openAdd) || {};
    const ticketOption = ticketCatDrop?.ticket_kinds?.length ? ticketCatDrop.ticket_kinds.map(val => ({
        label: val.title,
        value: val.id
    })) : [];

    const { mutate: addMutate, isPending } = useAddTicketApi();


    const onAddFinish = (values) => {
        addMutate(values, {
            onSuccess: (data) => {
                const newData = data?.ticket;
                const kind = newData?.kind_info?.title;
                const type = newData?.type;
                const total = newData?.total;
                const price = newData?.price;

                const formattedData = [
                    {
                        label: {
                            kind,
                            total,
                            type,
                            price
                        },
                        value: newData?.id
                    },
                    ...ticketList
                ]
                setTicketList(formattedData);
            }
        });
    };

    const handleRemove = (ticketId) => {
        setTicketList(ticketList.filter(ticket => ticket.value !== ticketId));
    };


    const onClose = () => {
        setOpenAdd(false);
        formEvent.setFieldValue('ticket_ids', [])
    };

    const onDone = () => {
        setOpenAdd(false);
        const ticketValues = ticketList?.length ? ticketList.map(val => val.value) : [];
        formEvent.setFieldValue('ticket_ids', ticketValues)
    };


    return (
        <>
            <Drawer
                title={"Add Ticket"}
                placement="right"
                size={"large"}
                onClose={onDone}
                open={openAdd}
                destroyOnClose={true}
                extra={
                    <Space>
                        <ButtonElm
                            variants={{ color: "none" }}
                            type="default"
                            onClick={onClose}
                        >Cancel
                        </ButtonElm>

                        <ButtonElm
                            disabled={isPending}
                            htmlType="submit"
                            onClick={() => form.submit()}
                        >Add Ticket
                        </ButtonElm>

                        <ButtonElm
                            onClick={onDone}
                        >Done
                        </ButtonElm>
                    </Space>
                }
            >
                <Form
                    form={form}
                    layout="vertical"
                    initialValues={{
                        event: null,
                        type: "paid",
                        kind_id: null,
                        total: null,
                        price: null
                    }}
                    onFinish={onAddFinish}
                >

                    <div
                        style={{ backgroundColor: colorBgContainerSecondary, borderColor: colorBorderSecondary }}
                        className="flex flex-col gap-3 p-4 pt-8 pb-0 my-4 relative border rounded-lg"
                    >
                        <span
                            style={{ backgroundColor: colorBgContainer, borderColor: colorBorderSecondary }}
                            className="absolute top-0 -translate-y-1/2 px-2 py-1 border rounded">
                            Ticket Details
                        </span>

                        <Row gutter={16}>
                            <Col span={12}>
                                <Form.Item
                                    label="Ticket Type"
                                    name="type"
                                    rules={[{ required: true, message: 'Please select a ticket type' }]}
                                >
                                    <Select
                                        placeholder="--Select any one--"
                                        onChange={(value) => {
                                            // Set price to null if "Free" is selected
                                            if (value === 'free') {
                                                form.setFieldsValue({ price: null });
                                            }
                                        }}
                                        options={[
                                            { value: 'free', label: <span>Free</span> },
                                            { value: 'paid', label: <span>Paid</span> }
                                        ]}
                                    />
                                </Form.Item>
                            </Col>

                            <Col span={12}>
                                <Form.Item noStyle shouldUpdate={(prevValues, currentValues) => prevValues.type !== currentValues.type}>
                                    {({ getFieldValue }) => (
                                        <Form.Item
                                            label="Price Per Ticket (AUD)"
                                            name="price"
                                            rules={[
                                                {
                                                    required: getFieldValue('type') === 'paid',
                                                    message: 'Please enter the price per ticket',
                                                },
                                            ]}
                                        >
                                            <InputNumber
                                                className='w-full'
                                                placeholder={getFieldValue('type') === 'free' ? "No charge for free tickets" : "Enter price..."}
                                                disabled={getFieldValue('type') === 'free'}
                                            />
                                        </Form.Item>
                                    )}
                                </Form.Item>
                            </Col>
                        </Row>

                        <Row gutter={16}>
                            <Col span={12}>
                                <Form.Item
                                    label="Ticket Kind"
                                    name="kind_id"
                                    rules={[{ required: true, message: 'Please select a ticket kind' }]}
                                >
                                    <Select
                                        placeholder="--Select any one--"
                                        options={ticketOption}
                                    />
                                </Form.Item>
                            </Col>
                            <Col span={12}>
                                <Form.Item
                                    label="Total No. of Tickets"
                                    name="total"
                                    rules={[{ required: true, message: 'Please enter the total number of tickets' }]}
                                >
                                    <InputNumber className='w-full' placeholder="Enter total..." />
                                </Form.Item>
                            </Col>
                        </Row>
                    </div>
                </Form>


                <div
                    style={{ backgroundColor: colorBgContainerSecondary, borderColor: colorBorderSecondary }}
                    className="flex flex-col gap-3 p-4 pt-8 pb-0 my-8 relative border rounded-lg"
                >
                    <span
                        style={{ backgroundColor: colorBgContainer, borderColor: colorBorderSecondary }}
                        className="absolute top-0 -translate-y-1/2 px-2 py-1 border rounded">
                        Tickets for this Event
                    </span>

                    <div className='mb-6'>
                        {ticketList?.length > 0 ? (
                            <Space direction='vertical' className='w-full'>
                                {ticketList.map((ticket) => (
                                    <Row
                                        key={ticket.value}
                                        className="ticket-row"
                                        style={{
                                            boxShadow: boxShadowTertiary,
                                            padding: padding,
                                            backgroundColor: colorBgContainer,
                                            borderRadius: borderRadiusLG
                                        }}
                                        align="middle"
                                    >
                                        <Col span={20}>
                                            <Row gutter={[16, 8]}>
                                                <Col span={6}>
                                                    <Text type='secondary'>Kind:</Text> <Text strong>{ticket.label.kind}</Text>
                                                </Col>
                                                <Col span={6}>
                                                    <Text type='secondary'>Total Tickets:</Text> <Text strong>{ticket.label.total}</Text>
                                                </Col>
                                                <Col span={6}>
                                                    <Text type='secondary'>Type:</Text> <Text strong>{upperFirst(ticket.label.type)}</Text>
                                                </Col>
                                                {ticket.label.type === "paid" ?
                                                    <Col span={6}>
                                                        <Text type='secondary'>Price:</Text> <Text strong>{ticket.label.price !== null ? `$${ticket.label.price}` : 'Free'}</Text>
                                                    </Col>
                                                    : null
                                                }
                                            </Row>
                                        </Col>
                                        <Col span={4} style={{ textAlign: 'right' }}>
                                            <ButtonElm
                                                type="text"
                                                icon={<DeleteOutlined className='text-red-600' />}
                                                onClick={() => handleRemove(ticket.value)}
                                            />
                                        </Col>
                                    </Row>
                                ))}
                            </Space>
                        ) : (
                            <Empty
                                image={Empty.PRESENTED_IMAGE_SIMPLE}
                                description={"Add Tickets for ths Event"}
                            />
                        )}
                    </div>

                </div>

            </Drawer>
        </>
    );
};

export default AddTicketsForEvent;
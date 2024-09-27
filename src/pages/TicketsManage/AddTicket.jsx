import React from 'react';
import { Drawer, Form, Space, Select, Row, Col, InputNumber, theme } from 'antd';
import { ButtonElm } from '../../components';
import { useTicketCatDropApi } from '../../apis/dropdownApi';
import { useAddTicketApi } from '../../apis/ticketManageApi';


const AddTicket = ({
    openAdd,
    setOpenAdd,
}) => {

    const [form] = Form.useForm();

    const {
        token: { colorBgContainer, colorBgContainerSecondary, colorBorderSecondary },
    } = theme.useToken();


    const { data: ticketCatDrop } = useTicketCatDropApi(openAdd) || {};
    const ticketOption = ticketCatDrop?.ticket_kinds?.length ? ticketCatDrop.ticket_kinds.map(val => ({
        label: val.title,
        value: val.id
    })) : [];

    const { mutate: addMutate, isPending } = useAddTicketApi();

    const onAddFinish = (values) => {
        addMutate(values, {
            onSuccess: () => {
                form.resetFields();
                setOpenAdd(false);
            }
        });
    };


    const onClose = () => {
        setOpenAdd(false);
    };

    return (
        <>
            <Drawer
                title={"Add Ticket"}
                placement="right"
                size={"large"}
                onClose={onClose}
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
                        >
                            Submit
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
                                    label="Event"
                                    name="event"
                                    rules={[{ required: true, message: 'Please select an event' }]}
                                >
                                    <Select
                                        placeholder="--Select any one--"
                                        options={[
                                            { value: 'sample', label: <span>sample</span> }
                                        ]}
                                    />
                                </Form.Item>
                            </Col>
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

                        <Row gutter={16}>
                            <Col span={12}>
                                <Form.Item shouldUpdate={(prevValues, currentValues) => prevValues.type !== currentValues.type}>
                                    {({ getFieldValue }) => (
                                        <Form.Item
                                            label="Price Per Ticket"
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
                    </div>

                </Form>
            </Drawer>
        </>
    );
};

export default AddTicket;
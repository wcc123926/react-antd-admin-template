import React from 'react';
import { Drawer, Form, Space, Select, Row, Col, InputNumber } from 'antd';
import { ButtonElm } from '../../components';
import { useTicketCatDropApi } from '../../apis/dropdownApi';
import { useAddTicketApi } from '../../apis/ticketManageApi';


const AddEvent = ({ openAdd, setOpenAdd }) => {

    const [form] = Form.useForm();

    const { data: ticketCatDrop } = useTicketCatDropApi() || {};
    const ticketOption = ticketCatDrop?.ticket_kinds?.length ? ticketCatDrop.ticket_kinds.map(val => ({
        label: val.title,
        value: val.id
    })) : [];

    const { mutate: addMutate, isPending } = useAddTicketApi();

    const onAddFinish = (values) => {
        addMutate(values)
        form.resetFields();
        setOpenAdd(false);
    };

    const onClose = () => {
        setOpenAdd(false);
    };

    return (
        <>
            <Drawer
                title={"Add Event"}
                placement="right"
                size={"large"}
                onClose={onClose}
                open={openAdd}
                destroyOnClose={true}
                extra={
                    <Space>
                        <ButtonElm onClick={onClose}>Cancel</ButtonElm>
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
                    onFinish={onAddFinish}
                >
                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Event*"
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
                                label="Ticket Type*"
                                name="type"
                                rules={[{ required: true, message: 'Please select a ticket type' }]}
                            >
                                <Select
                                    placeholder="--Select any one--"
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
                                label="Ticket Kind*"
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
                                label="Total No. of Tickets*"
                                name="total"
                                rules={[{ required: true, message: 'Please enter the total number of tickets' }]}
                            >
                                <InputNumber className='w-full' placeholder="Enter total..." />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Price Per Ticket*"
                                name="price"
                                dependencies={['type']}
                                rules={[
                                    ({ getFieldValue }) => ({
                                        required: getFieldValue('type') === 'paid',
                                        message: 'Please enter the price per ticket',
                                    }),
                                ]}
                            >
                                <InputNumber className='w-full' placeholder="Enter price..." />
                            </Form.Item>
                        </Col>
                    </Row>

                </Form>
            </Drawer>
        </>
    );
};

export default AddEvent;
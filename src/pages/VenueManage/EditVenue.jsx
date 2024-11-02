import React, { useEffect } from 'react';
import { Drawer, Form, Space, Row, Col, Input, theme, InputNumber } from 'antd';
import { ButtonElm } from '../../components';
import { useAddVenueApi } from '../../apis/eventManageApi';
import "react-quill/dist/quill.snow.css";
import { useQueryClient } from '@tanstack/react-query';
import { useEditVenueApi } from '../../apis/venueManage';


const EditVenue = ({
    openVenueEdit,
    setOpenVenueEdit,
    selected,
    setSelected
}) => {

    const [form] = Form.useForm();
    const queryClient = useQueryClient();

    const {
        token: { colorBgContainer, colorBgContainerSecondary, colorBorderSecondary },
    } = theme.useToken();

    const { mutate: editMutate, isPending } = useEditVenueApi();

    const onAddFinish = (values) => {

        const formattedValues = {
            ...values,
            id: selected.id
        }

        editMutate(formattedValues, {
            onSuccess: async () => {
                form.resetFields();
                setOpenVenueEdit(false);
                await queryClient.invalidateQueries({
                    queryKey: ['getVenueApi'],
                });
            }
        });
    };

    const onClose = () => {
        setOpenVenueEdit(false);
        form.resetFields();
        setSelected(null)
    };


    useEffect(() => {
        if (selected) {
            form.setFieldsValue({
                venue: selected.venue || null,
                address: selected.address || null,
                capacity: selected.capacity || null,
                contact_name: selected.contact_name || null,
                contact_phone: selected.contact_phone || null,
                contact_email: selected.contact_email || null,
                contact_website: selected.contact_website || null,
            });
        }
    }, [selected, form]);


    return (
        <Drawer
            title={"Edit Venue"}
            placement="right"
            size={"large"}
            onClose={onClose}
            open={openVenueEdit}
            destroyOnClose={true}
            extra={
                <Space>
                    <ButtonElm
                        variants={{ color: "none" }}
                        type="default"
                        onClick={onClose}
                    >
                        Cancel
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
                onFinish={onAddFinish}
                initialValues={{
                    venue: null,
                    address: null,
                    capacity: null,
                    contact_name: null,
                    contact_phone: null,
                    contact_email: null,
                    contact_website: null,
                }}
            >

                <div
                    style={{ backgroundColor: colorBgContainerSecondary, borderColor: colorBorderSecondary }}
                    className="flex flex-col gap-3 p-4 pt-8 pb-0 my-4 relative border rounded-lg"
                >
                    <span
                        style={{ backgroundColor: colorBgContainer, borderColor: colorBorderSecondary }}
                        className="absolute top-0 -translate-y-1/2 px-2 py-1 border rounded">
                        Venue Details
                    </span>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Venue Name"
                                name="venue"
                                rules={[{ required: true, message: 'Please enter the venue name' }]}
                            >
                                <Input placeholder="Enter venue name..." />
                            </Form.Item>
                        </Col>

                        <Col span={12}>
                            <Form.Item
                                label="Venue Address"
                                name="address"
                                rules={[{ required: true, message: 'Please enter the venue address' }]}
                            >
                                <Input placeholder="Enter venue address..." />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Venue Capacity"
                                name="capacity"
                                rules={[{ required: true, message: 'Please enter the venue capacity' }]}
                            >
                                <InputNumber className="w-full" placeholder="Enter capacity..." />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="Venue Contact Name"
                                name="contact_name"
                                rules={[{ required: true, message: 'Please enter the venue contact name' }]}
                            >
                                <Input placeholder="Enter contact name..." />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Venue Contact Phone"
                                name="contact_phone"
                                rules={[{ required: true, message: 'Please enter the contact phone number' }]}
                            >
                                <Input type="tel" className="w-full" placeholder="Enter phone number..." />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="Venue Contact Email"
                                name="contact_email"
                                rules={[
                                    { required: true, message: 'Please enter the contact email' },
                                    { type: 'email', message: 'Please enter a valid email' }
                                ]}
                            >
                                <Input placeholder="Enter email..." />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Venue Contact Website"
                                name="contact_website"
                                rules={[
                                    { required: true, message: 'Please enter the website URL' },
                                    { type: 'url', message: 'Please enter a valid URL' }
                                ]}
                            >
                                <Input
                                    placeholder="Enter website..."
                                />
                            </Form.Item>
                        </Col>
                    </Row>
                </div>

            </Form>
        </Drawer>
    );
};

export default EditVenue;

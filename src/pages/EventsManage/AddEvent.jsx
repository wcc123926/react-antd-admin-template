import React, { useEffect } from 'react';
import { Drawer, Form, Space, Select, Row, Col, Input, Checkbox, DatePicker, InputNumber, Upload, Button, theme } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { ButtonElm } from '../../components';
import dayjs from 'dayjs';
import { useEventCategoryApi, useVenueDropApi } from '../../apis/dropdownApi';
import { useAddEventApi } from '../../apis/eventManageApi';
import "react-quill/dist/quill.snow.css";
import Editor from '../../components/Editor';


const AddEvent = ({ openAdd, setOpenAdd }) => {

    const [form] = Form.useForm();

    const {
        token: { colorBgContainer, colorBgContainerSecondary, colorBorder, colorBorderSecondary, colorText },
    } = theme.useToken();


    const { data: eventCategoryDrop } = useEventCategoryApi() || {};
    const eventCategoryOptions = eventCategoryDrop?.categories?.map(val => ({
        label: val.title,
        value: val.id
    })) || [];

    const { data: venueDrop } = useVenueDropApi() || {};
    const venueOptions = venueDrop?.venues?.map(val => ({
        label: val.name,
        value: val.id
    })) || [];

    const { mutate: addMutate, isPending, isSuccess } = useAddEventApi();

    const normFile = (e) => {
        console.log('Upload event:', e);
        if (Array.isArray(e)) {
            return e;
        }
        return e?.fileList;
    };

    const onAddFinish = (values) => {
        console.log(values)
        // addMutate(values);
    };

    useEffect(() => {
        if (isSuccess) {
            form.resetFields();
            setOpenAdd(false);
        }
    }, [isSuccess, form, setOpenAdd]);

    const onClose = () => {
        setOpenAdd(false);
    };

    return (
        <Drawer
            title={"Add Event"}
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
            >
                <div
                    style={{ backgroundColor: colorBgContainerSecondary, borderColor: colorBorderSecondary }}
                    className="flex flex-col gap-3 p-4 pt-8 pb-0 my-8 relative border rounded-lg"
                >
                    <span
                        style={{ backgroundColor: colorBgContainer, borderColor: colorBorderSecondary }}
                        className="absolute top-0 -translate-y-1/2 px-2 py-1 border rounded">
                        Event Details
                    </span>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Event Category*"
                                name="event_category"
                                rules={[{ required: true, message: 'Please select an event category' }]}
                            >
                                <Select
                                    placeholder="--Select any one--"
                                    options={eventCategoryOptions}
                                />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="Category*"
                                name="category"
                                rules={[{ required: true, message: 'Please select a category' }]}
                            >
                                <Select placeholder="--Select any one--" />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Title*"
                                name="title"
                                rules={[{ required: true, message: 'Please enter the event title' }]}
                            >
                                <Input placeholder="Enter title..." />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="Status*"
                                name="status"
                                rules={[{ required: true, message: 'Please select the event status' }]}
                            >
                                <Select placeholder="--Select any one--" options={[
                                    { value: 'active', label: 'Active' },
                                    { value: 'inactive', label: 'Inactive' }
                                ]} />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={24}>
                            <Form.Item
                                label="Descriptions*"
                                name="description"
                                rules={[{ required: true, message: 'Please enter the event description' }]}
                            >
                                <Editor
                                    placeholder={"Write something here..."}
                                />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Start Date*"
                                name="start_date"
                                rules={[{
                                    required: true, message: 'Please select the start date',
                                    validator: (_, value) =>
                                        value && value.isAfter(dayjs()) ? Promise.resolve() : Promise.reject('Start date must be in the future')
                                }]}
                            >
                                <DatePicker className='w-full' />
                            </Form.Item>
                        </Col>
                        <div className='flex-grow flex justify-evenly gap-3 items-center'>
                            <Form.Item className='m-0' name="featured" valuePropName="checked">
                                <Checkbox>Featured</Checkbox>
                            </Form.Item>
                            <Form.Item className='m-0' name="popular" valuePropName="checked">
                                <Checkbox>Popular</Checkbox>
                            </Form.Item>
                        </div>
                    </Row>
                </div>


                <div
                    style={{ backgroundColor: colorBgContainerSecondary, borderColor: colorBorderSecondary }}
                    className="flex flex-col gap-3 p-4 pt-8 pb-0 my-8 relative border rounded-lg"
                >
                    <span
                        style={{ backgroundColor: colorBgContainer, borderColor: colorBorderSecondary }}
                        className="absolute top-0 -translate-y-1/2 px-2 py-1 border rounded">
                        Venue Details
                    </span>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Venue*"
                                name="venue_id"
                                rules={[{ required: true, message: 'Please select a venue' }]}
                            >
                                <Select
                                    placeholder="--Select any one--"
                                    options={venueOptions}
                                />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="Venue Name*"
                                name="venue_name"
                                rules={[{ required: true, message: 'Please enter the venue name' }]}
                            >
                                <Input placeholder="Enter venue name..." />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Venue Capacity*"
                                name="venue_capacity"
                                rules={[{ required: true, message: 'Please enter the venue capacity' }]}
                            >
                                <InputNumber className="w-full" placeholder="Enter capacity..." />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="Venue Contact Name*"
                                name="venue_contact_name"
                                rules={[{ required: true, message: 'Please enter the venue contact name' }]}
                            >
                                <Input placeholder="Enter contact name..." />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Venue Contact Phone*"
                                name="venue_contact_phone"
                                rules={[{ required: true, message: 'Please enter the contact phone number' }]}
                            >
                                <InputNumber className="w-full" placeholder="Enter phone number..." />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="Venue Contact Email*"
                                name="venue_contact_email"
                                rules={[{ required: true, message: 'Please enter the contact email' }, { type: 'email', message: 'Please enter a valid email' }]}
                            >
                                <Input placeholder="Enter email..." />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Venue Address*"
                                name="venue_address"
                                rules={[{ required: true, message: 'Please enter the venue address' }]}
                            >
                                <Input placeholder="Enter venue address..." />
                            </Form.Item>
                        </Col>

                        <Col span={12}>
                            <Form.Item
                                label="Venue Contact Website"
                                name="venue_contact_website"
                                rules={[{ type: 'url', message: 'Please enter a valid URL' }]}
                            >
                                <Input
                                    addonBefore="http://"
                                    addonAfter=".com"
                                    placeholder="Enter website..."
                                />
                            </Form.Item>
                        </Col>
                    </Row>
                </div>


                <div
                    style={{ backgroundColor: colorBgContainerSecondary, borderColor: colorBorderSecondary }}
                    className="flex flex-col gap-3 p-4 pt-8 pb-0 my-8 relative border rounded-lg"
                >
                    <span
                        style={{ backgroundColor: colorBgContainer, borderColor: colorBorderSecondary }}
                        className="absolute top-0 -translate-y-1/2 px-2 py-1 border rounded">
                        Organizer Details
                    </span>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Organizer*"
                                name="organizer"
                                rules={[{ required: true, message: 'Please enter the organizer name' }]}
                            >
                                <Input placeholder="Enter organizer name..." />
                            </Form.Item>
                        </Col>

                        <Col span={12}>
                            <Form.Item
                                label="Organizer Email Address*"
                                name="organizer_email"
                                rules={[{ required: true, message: 'Please enter the organizer email' }, { type: 'email', message: 'Please enter a valid email' }]}
                            >
                                <Input placeholder="Enter organizer email..." />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Organizer Contact*"
                                name="organizer_contact"
                                rules={[{ required: true, message: 'Please enter the organizer contact number' }]}
                            >
                                <InputNumber className="w-full" placeholder="Enter contact number..." />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                name="upload"
                                label="Upload"
                                valuePropName="fileList"
                                getValueFromEvent={normFile}
                            >
                                <Upload
                                    name="logo"
                                    action="/upload.do"
                                    accept="image/*"
                                    maxCount={1}
                                    listType="picture"
                                >
                                    <Button icon={<UploadOutlined />}>Click to upload</Button>
                                </Upload>
                            </Form.Item>
                        </Col>
                    </Row>
                </div>

            </Form>
        </Drawer>
    );
};

export default AddEvent;

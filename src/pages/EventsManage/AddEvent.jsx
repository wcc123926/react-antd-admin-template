import React, { useState } from 'react';
import { Drawer, Form, Space, Select, Row, Col, Input, Checkbox, DatePicker, InputNumber, Upload, Button, theme, Divider } from 'antd';
import { UploadOutlined, PlusOutlined } from '@ant-design/icons';
import { ButtonElm } from '../../components';
import dayjs from 'dayjs';
import { useEventCategoryApi, useVenueDropApi } from '../../apis/dropdownApi';
import { useAddEventApi } from '../../apis/eventManageApi';
import "react-quill/dist/quill.snow.css";
import Editor from '../../components/Editor';
import AddVenue from './AddVenue';


const AddEvent = ({ openAdd, setOpenAdd }) => {

    const [form] = Form.useForm();

    const {
        token: { colorBgContainer, colorBgContainerSecondary, colorBorderSecondary, colorText },
    } = theme.useToken();

    const [openVenueAdd, setOpenVenueAdd] = useState(false)

    const { data: eventCategoryDrop } = useEventCategoryApi(openAdd) || {};
    const eventCategoryOptions = eventCategoryDrop?.category?.map(val => ({
        label: val.title,
        value: val.id
    })) || [];

    const { data: venueDrop } = useVenueDropApi(openAdd) || {};
    const venueOptions = venueDrop?.venue?.map(val => ({
        label: val.venue,
        value: val.id
    })) || [];

    const { mutate: addMutate, isPending } = useAddEventApi();

    const normFile = (e) => {
        if (Array.isArray(e)) {
            return e;
        }
        return e?.fileList;
    };

    const onAddFinish = (values) => {
        console.log(values)
        // addMutate(values, {
        //     onSuccess: () => {
        //         form.resetFields();
        //         setOpenAdd(false);
        //     }
        // });
    };

    const onClose = () => {
        setOpenAdd(false);
        form.resetFields();
    };

    const openVenueModal = () => {
        setOpenVenueAdd(true)
    }
    /*Form onChange***************************************************** */

    const onChangeCat = (valId) => {
        const newStatus = eventCategoryDrop?.category?.find(val => val.id === valId)?.status;
        form.setFieldValue("status", newStatus);
    }

    const onChangeVenue = (valId) => {
        const newStatus = venueDrop?.venue?.find(val => val.id === valId);
        console.log(newStatus)
        form.setFieldsValue({
            ...newStatus,
            venue_id: newStatus.id
        });
    }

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
                initialValues={{
                    category: null,
                    status: null
                }}
            >
                <div
                    style={{ backgroundColor: colorBgContainerSecondary, borderColor: colorBorderSecondary }}
                    className="flex flex-col gap-3 p-4 pt-8 pb-0 mb-8 mt-4 relative border rounded-lg"
                >
                    <span
                        style={{ backgroundColor: colorBgContainer, borderColor: colorBorderSecondary }}
                        className="absolute top-0 -translate-y-1/2 px-2 py-1 border rounded">
                        Event Details
                    </span>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Category"
                                name="category"
                                rules={[{ required: true, message: 'Please select an event category' }]}
                            >
                                <Select
                                    showSearch
                                    filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())}
                                    onChange={onChangeCat}
                                    placeholder="--Select any one--"
                                    options={eventCategoryOptions}
                                />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="Status"
                                name="status"
                            >
                                <Select disabled={true} placeholder="--Select any one--" options={[
                                    { value: 'active', label: 'Active' },
                                    { value: 'inactive', label: 'Inactive' }
                                ]} />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Title"
                                name="title"
                                rules={[{ required: true, message: 'Please enter the event title' }]}
                            >
                                <Input placeholder="Enter title..." />
                            </Form.Item>
                        </Col>

                    </Row>

                    <Row gutter={16}>
                        <Col span={24}>
                            <Form.Item
                                label="Descriptions"
                                name="detail"
                                rules={[{ required: true, message: 'Please enter the event detail' }]}
                            >
                                <Editor placeholder={"Write something here..."} />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Start Date"
                                name="start"
                                rules={[
                                    { required: true, message: 'Please select the start date' },
                                    () => ({
                                        validator(_, value) {
                                            if (!value || value.isAfter(dayjs())) { return Promise.resolve(); }
                                            return Promise.reject(new Error('Start date must be in the future!'));
                                        },
                                    }),
                                ]}
                            >
                                <DatePicker
                                    showTime
                                    format={"YYYY-MM-DD HH:mm:ss"}
                                    className="w-full"
                                />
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
                                label="Venue"
                                name="venue_id"
                                rules={[{ required: true, message: 'Please select a venue' }]}
                            >
                                <Select
                                    placeholder="--Select any one--"
                                    options={venueOptions}
                                    onChange={onChangeVenue}
                                    showSearch
                                    filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())}
                                    dropdownRender={(menu) => (
                                        <>
                                            {menu}
                                            <Divider style={{ margin: '8px 0' }} />
                                            <ButtonElm
                                                type="text"
                                                className='w-full'
                                                icon={<PlusOutlined />}
                                                onClick={openVenueModal}
                                            >
                                                Add Venue
                                            </ButtonElm>
                                        </>
                                    )}
                                />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="Venue Name"
                                name="venue"
                            >
                                <Input readOnly={true} placeholder="Enter venue name..." />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Venue Capacity"
                                name="capacity"
                            >
                                <InputNumber readOnly={true} className="w-full" placeholder="Enter capacity..." />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="Venue Contact Name"
                                name="contact_name"
                            >
                                <Input readOnly={true} placeholder="Enter contact name..." />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Venue Contact Phone"
                                name="contact_phone"
                            >
                                <InputNumber readOnly={true} className="w-full" placeholder="Enter phone number..." />
                            </Form.Item>
                        </Col>
                        <Col span={12}>
                            <Form.Item
                                label="Venue Contact Email"
                                name="contact_email"
                                rules={[{ type: 'email', message: 'Please enter a valid email' }]}
                            >
                                <Input readOnly={true} placeholder="Enter email..." />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={12}>
                            <Form.Item
                                label="Venue Address"
                                name="address"
                            >
                                <Input
                                    readOnly={true}
                                    placeholder="Enter venue address..."
                                />
                            </Form.Item>
                        </Col>

                        <Col span={12}>
                            <Form.Item
                                label="Venue Contact Website"
                                name="contact_website"
                            >
                                <Input
                                    readOnly={true}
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
                                label="Organizer"
                                name="organizer"
                                rules={[{ required: true, message: 'Please enter the organizer name' }]}
                            >
                                <Input placeholder="Enter organizer name..." />
                            </Form.Item>
                        </Col>

                        <Col span={12}>
                            <Form.Item
                                label="Organizer Email Address"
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
                                label="Organizer Contact"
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
                                    name="image_url"
                                    action="/upload.do"
                                    accept="image/"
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

            <AddVenue
                openVenueAdd={openVenueAdd}
                setOpenVenueAdd={setOpenVenueAdd}
            />

        </Drawer>
    );
};

export default AddEvent;
/**
 * 
 * body:
    {
        "title": "new events",
        "detail": "aldkfabsldkf dfasdofhasoie",
        "start": "2024-10-11 04:39:00",
        "is_featured": 1,
        "is_popular": 1,
        "organizer": "rahul",
        "email": "rahul@gmicl.com",
        "phone": "9841526352",
        "image": "{{image_file}}",
        "cat_id": {{category_id}},
        "subcat_id":1,
        "artist_ids": [{{artist_id}}],
        "ticket_ids": [{{ticket_id}}],
        "venue_id": {{venue_id}}
    }

 venue res:
    {
        "id": 162,
        "venue": "Auburn park",
        "address": "Macquarie Road, Auburn NSW, Australia",
        "capacity": "100",
        "contact_name": "Rabina",
        "contact_phone": "1234567890",
        "contact_email": "Rabinasabinanco@gmail.com",
        "contact_website": "https:\/\/www.sabinanco.com",
        "status": "active",
        "event_id": null,
        "added_by": null,
        "created_at": "2023-02-19T15:41:36.000000Z",
        "updated_at": "2023-02-19T15:41:36.000000Z"
    },

 */


/**
 * 
 * ***********************************
 *  we create a venue add inside the event add
 *  make only venue drop required and disable other venue fields
 *      auto fill them when a venue is selected
 */
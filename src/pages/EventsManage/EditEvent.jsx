import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Drawer, Form, Space, Select, Row, Col, Input, Checkbox, DatePicker, InputNumber, Upload, Button, theme, Divider, Image, Typography, Progress } from 'antd';
import { UploadOutlined, PlusOutlined } from '@ant-design/icons';
import { ButtonElm } from '../../components';
import dayjs from 'dayjs';
import { useArtistDropApi, useEventCategoryApi, useVenueDropApi } from '../../apis/dropdownApi';
import { useEditEventApi } from '../../apis/eventManageApi';
import "react-quill/dist/quill.snow.css";
import Editor from '../../components/Editor';
import AddVenue from './AddVenue';
import { EyeOutlined } from '@ant-design/icons';
import { useUploadArtist } from '../../apis/filesApi';
import { useAddTicketApi } from '../../apis/ticketManageApi';
import AddTicketsForEvent from './AddTicketsForEvent';
import AddArtist from '../ArtistsManage/AddAritst';
import { useQueryClient } from '@tanstack/react-query';

const { Text } = Typography;

const EditEvent = ({
    searchKey,
    openEdit,
    setOpenEdit,
    selected,
    setSelected
}) => {

    const [form] = Form.useForm();
    const queryClient = useQueryClient();

    const {
        token: { colorBgContainer, colorBgContainerSecondary, colorBorderSecondary },
    } = theme.useToken();

    const [openVenueAdd, setOpenVenueAdd] = useState(false)
    const [openArtistAdd, setOpenArtistAdd] = useState(false)
    const [matchingArtists, setMatchingArtists] = useState([]);

    const [openTicketAdd, setOpenTicketAdd] = useState(false)
    const [ticketList, setTicketList] = useState([])

    // To update the ticket list with selected event's existing tickets
    useEffect(() => {
        if (selected?.ticket_info) {
            const formatSelectedTicket = selected?.ticket_info?.map(val => {
                const kind = val?.kind_info?.title;
                const type = val?.type;
                const total = val?.total;
                const price = val?.price;
                return ({
                    label: {
                        kind,
                        total,
                        type,
                        price
                    },
                    value: val?.id
                })
            });
            setTicketList(formatSelectedTicket)
        }
    }, [selected?.ticket_info])

    // format used for ticket dropdown
    const ticketOptions = useMemo(() => ticketList?.map(({ label, value }) => {
        const { kind, total, price } = label;
        const labelText = [
            kind,
            `total: ${total}`,
            price !== null ? `${price}$` : 'Free'
        ].join(', ');

        return { value, label: labelText };
    }), [ticketList]);



    /**Event Category******************************************************************* */
    const { data: eventCategoryDrop } = useEventCategoryApi(openEdit) || {};
    const eventCategoryOptions = eventCategoryDrop?.category?.map(val => ({
        label: val.title,
        value: val.id
    })) || [];


    /**Venue******************************************************************* */
    const { data: venueDrop } = useVenueDropApi(openEdit) || {};
    const venueOptions = venueDrop?.venue?.map(val => ({
        label: val.venue,
        value: val.id
    })) || [];


    /**Artist******************************************************************* */
    const { data } = useArtistDropApi(openEdit) || {};
    const artistData = data;

    // To update the Artist list with selected event's existing artists
    useEffect(() => {
        if (selected?.artist_info) {
            const formatSelectedArtist = selected?.artist_info?.map(val => (val.old_id))
            setMatchingArtists(selected?.artist_info)
            form.setFieldValue("artist_ids", formatSelectedArtist);
        }
    }, [selected?.artist_info, form])

    const artistOptions = artistData?.map(val => ({
        label: val.name,
        value: val.id
    })) || [];

    /*************************************************************************** */

    const { reset: resetTickets } = useAddTicketApi();
    const { mutate: editMutate, isPending } = useEditEventApi();
    const { mutate: uploadMutate, reset: uploadReset, isPending: isUploading } = useUploadArtist();


    const [fileList, setFileList] = useState([]);

    const handleUpload = ({ file, onSuccess }) => {
        const formData = new FormData();
        formData.append('image', file);

        uploadMutate(formData, {
            onSuccess: (data) => {
                onSuccess(data);
                setFileList(data)
            },
        });
    };

    const onAddFinish = (values) => {
        const formattedValues = {
            ...values,
            id: selected.id,
            is_featured: values.is_featured ? 1 : 0,
            is_popular: values.is_popular ? 1 : 0,
            start: values.start ? dayjs(values.start).format("YYYY-MM-DD HH:mm:ss") : null,
            end: values.end ? dayjs(values.end).format("YYYY-MM-DD HH:mm:ss") : null,
            image: selected.image_url ?? fileList?.image
        };

        editMutate(formattedValues, {
            onSuccess: async () => {
                onClose();
                setTicketList([]);
                await queryClient.invalidateQueries({
                    queryKey: ['getEventApi']
                })
            }
        });
    };


    const onClose = () => {
        setOpenEdit(false);
        setSelected(null)
        fileReset();
        resetTickets();
        setMatchingArtists([]);
        form.resetFields();
    };

    const fileReset = () => {
        setFileList(null);
        uploadReset();
    }

    const openTicketModal = () => {
        setOpenTicketAdd(true)
    }

    const openVenueModal = () => {
        setOpenVenueAdd(true)
    }

    const openArtistModal = () => {
        setOpenArtistAdd(true)
    }

    /*Form onChange***************************************************** */

    const onChangeCat = (valId) => {
        const newStatus = eventCategoryDrop?.category?.find(val => val.id === valId)?.status;
        form.setFieldValue("status", newStatus);
    }

    const onChangeVenue = useCallback((valId) => {
        const newStatus = venueDrop?.venue?.find(val => val.id === valId);
        form.setFieldsValue({
            ...newStatus,
            venue_id: newStatus?.id
        });
    }, [form, venueDrop?.venue])

    const handleAritstView = (valId) => {
        const matchingArtists = valId.map(id => artistData?.find(artist => artist.id === id));
        setMatchingArtists(matchingArtists);
    }


    useEffect(() => {
        if (selected) {
            form.setFieldsValue({
                "cat_id": selected.cat_id ?? null,
                "status": selected.status ?? null,

                "subcat_id": selected.subcat_id ?? null,
                "title": selected.title ?? null,
                "is_featured": selected.is_featured ? true : false,
                "is_popular": selected.is_popular ? true : false,
                "detail": selected.detail ?? null,
                "start": selected.start ? dayjs(selected.start) : null,
                "end": selected.end ? dayjs(selected.end) : null,

                "image": selected.image ?? null,

                "organizer": selected.organizer ?? null,
                "email": selected.email ?? null,
                "phone": selected.phone ?? null,

                // "artist_ids": selected.artist_ids ?? []
            });
        }
    }, [selected, form]);

    useEffect(() => {
        form.setFieldValue("ticket_ids", ticketOptions ?? [])
    }, [ticketOptions, form])

    useEffect(() => {
        if (selected?.venue_id) {
            onChangeVenue(selected?.venue_id)
        }
    }, [onChangeVenue, selected?.venue_id])


    return (
        <Drawer
            title={"Edit Event"}
            placement="right"
            size={"large"}
            onClose={onClose}
            open={openEdit}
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
                        disabled={isPending || isUploading}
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
                    "cat_id": null,
                    "subcat_id": null,
                    "title": null,
                    "is_featured": false,
                    "is_popular": false,
                    "detail": null,
                    "ticket_ids": [],
                    "start": null,
                    "end": null,
                    "image": null,
                    "venue_id": null,
                    "organizer": null,
                    "email": null,
                    "phone": null,
                    "artist_ids": []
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
                                name="cat_id"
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

                        <div className='flex-grow flex justify-evenly gap-3 items-center'>
                            <Form.Item
                                className='m-0'
                                name="is_featured"
                                valuePropName="checked">
                                <Checkbox>Featured</Checkbox>
                            </Form.Item>
                            <Form.Item
                                className='m-0'
                                name="is_popular"
                                valuePropName="checked"
                            >
                                <Checkbox>Popular</Checkbox>
                            </Form.Item>
                        </div>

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
                        {/* Start Date */}
                        <Col span={12}>
                            <Form.Item
                                label="Start Date & Time"
                                name="start"
                                rules={[
                                    { required: true, message: 'Please select the start date and time' },
                                    () => ({
                                        validator(_, value) {
                                            if (!value || value.isAfter(dayjs().subtract(1, 'second'))) {
                                                return Promise.resolve();
                                            }
                                            return Promise.reject(new Error('Start date must be in the future!'));
                                        },
                                    }),
                                ]}
                            >
                                <DatePicker
                                    showTime
                                    format="YYYY-MM-DD HH:mm:ss"
                                    className="w-full"
                                    disabledDate={(current) => current && current < dayjs().startOf('day')}
                                    disabledTime={(current) => {
                                        const now = dayjs();

                                        if (current && current.isSame(now, 'day')) {
                                            const isCurrentHour = current.hour() === now.hour();
                                            const isCurrentMinute = current.minute() === now.minute();

                                            return {
                                                disabledHours: () => [...Array(now.hour()).keys()],
                                                disabledMinutes: () => (isCurrentHour ? [...Array(now.minute()).keys()] : []),
                                                disabledSeconds: () => (isCurrentHour && isCurrentMinute ? [...Array(now.second()).keys()] : []),
                                            };
                                        }
                                        return {};
                                    }}

                                    onChange={() => form.validateFields(["end"])}
                                />
                            </Form.Item>
                        </Col>

                        {/* End Date */}
                        <Col span={12}>
                            <Form.Item
                                label="End Date & Time"
                                name="end"
                                dependencies={['start']}
                                rules={[
                                    { required: true, message: 'Please select the end date and time' },
                                    ({ getFieldValue }) => ({
                                        validator(_, value) {
                                            const start = getFieldValue('start');
                                            if (!value || (start && value.isAfter(start))) {
                                                return Promise.resolve();
                                            }
                                            return Promise.reject(new Error('End date must be after the start date!'));
                                        },
                                    }),
                                ]}
                            >
                                <DatePicker
                                    showTime
                                    format="YYYY-MM-DD HH:mm:ss"
                                    className="w-full"
                                    disabledDate={(current) => {
                                        const start = form.getFieldValue('start');
                                        return current && current < (start ? start.startOf('day') : dayjs().startOf('day'));
                                    }}
                                    disabledTime={(current) => {
                                        const start = form.getFieldValue('start');

                                        if (start && current && current.isSame(start, 'day')) {
                                            const isCurrentHour = current.hour() === start.hour();
                                            const isCurrentMinute = current.minute() === start.minute();

                                            return {
                                                disabledHours: () => [...Array(start.hour()).keys()],
                                                disabledMinutes: () => (isCurrentHour ? [...Array(start.minute()).keys()] : []),
                                                disabledSeconds: () => (isCurrentHour && isCurrentMinute ? [...Array(start.second()).keys()] : []),
                                            };
                                        }
                                        return {};
                                    }}


                                    onChange={() => form.validateFields(["start"])}
                                />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row gutter={16}>
                        <Col span={24}>
                            <Form.Item
                                label="Tickets"
                                name="ticket_ids"
                                rules={[{ required: true, message: 'Please choose tickets' }]}
                            >
                                <Select
                                    placeholder="--Select any one--"
                                    showSearch
                                    options={ticketOptions}
                                    mode='multiple'
                                    filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())}
                                    dropdownRender={(menu) => (
                                        <>
                                            {menu}
                                            <Divider style={{ margin: '8px 0' }} />
                                            <ButtonElm
                                                type="text"
                                                className='w-full'
                                                icon={<PlusOutlined />}
                                                onClick={openTicketModal}
                                            >
                                                Add Tickets
                                            </ButtonElm>
                                        </>
                                    )}
                                />
                            </Form.Item>
                        </Col>
                    </Row>

                    <Row>
                        <Col span={24}>
                            <Form.Item
                                name="image"
                                label="Upload Event Cover Image"
                            >
                                <Upload
                                    name="image"
                                    customRequest={handleUpload}
                                    accept="image/*"
                                    maxCount={1}
                                    listType="picture"
                                    onChange={fileReset}
                                    progress={<Progress type="line" />}
                                >
                                    <Button icon={<UploadOutlined />}>Click to upload</Button>
                                </Upload>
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
                                <Input type="tel" className="w-full" placeholder="Enter phone number..." />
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
                                name="email"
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
                                name="phone"
                                rules={[{ required: true, message: 'Please enter the organizer contact number' }]}
                            >
                                <Input type="tel" className="w-full" placeholder="Enter phone number..." />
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
                        Artist Details
                    </span>

                    <Row gutter={16}>
                        <Col span={24}>
                            <Form.Item
                                label="Artist"
                                name="artist_ids"
                                rules={[{ required: true, message: 'Please choose an artist' }]}
                            >
                                <Select
                                    placeholder="--Select any one--"
                                    options={artistOptions}
                                    onChange={handleAritstView}
                                    showSearch
                                    mode='multiple'
                                    filterOption={(input, option) => (option?.label ?? '').toLowerCase().includes(input.toLowerCase())}
                                    dropdownRender={(menu) => (
                                        <>
                                            {menu}
                                            <Divider style={{ margin: '8px 0' }} />
                                            <ButtonElm
                                                type="text"
                                                className='w-full'
                                                icon={<PlusOutlined />}
                                                onClick={openArtistModal}
                                            >
                                                Add Artist
                                            </ButtonElm>
                                        </>
                                    )}
                                />
                            </Form.Item>
                        </Col>
                    </Row>

                    {matchingArtists?.length ?
                        <div className='pb-2 text-center grid gap-3 grid-cols-[repeat(auto-fill,minmax(56px,1fr))] '>
                            {matchingArtists?.map((val) => (
                                <Space direction='vertical' key={val.id}>
                                    <div className='ml-2 w-14 flex-shrink-0'>
                                        <Image
                                            visible={false}
                                            src={val?.image_url}
                                            alt='Artist'
                                            className='w-full aspect-square rounded-full object-cover object-top'
                                            preview={{
                                                mask: <EyeOutlined />
                                            }}
                                        />
                                    </div>

                                    <Text type='secondary' ellipsis>{val.name}</Text>
                                </Space>
                            ))}
                        </div>
                        : null
                    }
                </div>
            </Form>

            <AddTicketsForEvent
                openAdd={openTicketAdd}
                setOpenAdd={setOpenTicketAdd}
                ticketList={ticketList}
                setTicketList={setTicketList}
                formEvent={form}
            />

            <AddVenue
                openVenueAdd={openVenueAdd}
                setOpenVenueAdd={setOpenVenueAdd}
                eventComp={true}
            />

            <AddArtist
                openEdit={openArtistAdd}
                setopenEdit={setOpenArtistAdd}
                eventComp={true}
            />

        </Drawer>
    );
};

export default EditEvent;

import React from 'react';
import { Drawer, Form, Space, Select, Row, Col, Input, Upload, Button, theme } from 'antd';
import { UploadOutlined } from '@ant-design/icons';
import { ButtonElm } from '../../components';
import Editor from '../../components/Editor';
import { useAddArtistApi } from '../../apis/artistApi';
import { useQueryClient } from '@tanstack/react-query';


const AddArtist = ({ openAdd, setOpenAdd, eventComp = false }) => {

    const [form] = Form.useForm();
    const queryClient = useQueryClient();

    const {
        token: { colorBgContainer, colorBgContainerSecondary, colorBorderSecondary },
    } = theme.useToken();

    const { mutate: addMutate, isPending } = useAddArtistApi();

    const onAddFinish = ({ name, detail, status, image }) => {
        const formData = new FormData();
        formData.append('image', image.file);
        formData.append('name', name);
        formData.append('detail', detail);
        formData.append('status', status);

        addMutate(formData, {
            onSuccess: async () => {
                onClose();
                if (eventComp) {
                    await queryClient.invalidateQueries({
                        queryKey: ['artistDropApi']
                    })
                }
                else {
                    await queryClient.invalidateQueries({
                        queryKey: ['artistApi'],
                    });
                }
            }
        })
    };

    const onClose = () => {
        setOpenAdd(false);
        form.resetFields();
    };

    return (
        <>
            <Drawer
                title={"Add Artist"}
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
                        name: null,
                        status: "active",
                        description: null,
                        upload: null,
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
                            Artist Details
                        </span>

                        <Row gutter={16}>
                            <Col span={12}>
                                <Form.Item
                                    label="Name"
                                    name="name"
                                    rules={[{ required: true, message: 'Please select an name' }]}
                                >
                                    <Input placeholder="Enter aritst name..." />
                                </Form.Item>
                            </Col>

                            <Col span={12}>
                                <Form.Item
                                    label="Status"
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
                                    label="Descriptions"
                                    name="detail"
                                    rules={[{ required: true, message: 'Please enter the event description' }]}
                                >
                                    <Editor placeholder={"Write something here..."} />
                                </Form.Item>
                            </Col>
                        </Row>

                        <Row gutter={16}>
                            <Col span={24}>
                                <Form.Item
                                    name="image"
                                    label="Upload"
                                    rules={[{ required: true, message: 'Please upload the artist image' }]}
                                >
                                    <Upload
                                        name="image"
                                        beforeUpload={() => false}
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
        </>
    );
};

export default AddArtist;
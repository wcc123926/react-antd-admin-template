import React, { useEffect } from 'react';
import { Drawer, Form, Space, Select, Row, Col, InputNumber } from 'antd';
import { ButtonElm } from '../../components';
import { useTicketCatDropApi } from '../../apis/dropdownApi';
import { useAddTicketApi } from '../../apis/ticketManageApi';


const AddTicket = ({ openAdd, setOpenAdd }) => {

    const [form] = Form.useForm();

    const { data: ticketCatDrop } = useTicketCatDropApi(openAdd) || {};
    const ticketOption = ticketCatDrop?.ticket_kinds?.length ? ticketCatDrop.ticket_kinds.map(val => ({
        label: val.title,
        value: val.id
    })) : [];

    const { mutate: addMutate, isPending, isSuccess } = useAddTicketApi();

    const onAddFinish = (values) => {
        addMutate(values)
    };
    useEffect(() => {
        if (isSuccess) {
            form.resetFields();
            setOpenAdd(false);
        }
    }, [isSuccess, form, setOpenAdd])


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

export default AddTicket;

// import React, { useState } from 'react';
// import { Button, Form, Input, Modal, Radio } from 'antd';
// const App = () => {
//   const [form] = Form.useForm();
//   const [formValues, setFormValues] = useState();
//   const [open, setOpen] = useState(false);
//   const onCreate = (values) => {
//     console.log('Received values of form: ', values);
//     setFormValues(values);
//     setOpen(false);
//   };
//   return (
//     <>
//       <Modal
//         open={open}
//         title="Create a new collection"
//         okText="Create"
//         cancelText="Cancel"
//         okButtonProps={{
//           autoFocus: true,
//           htmlType: 'submit',
//         }}
//         onCancel={() => setOpen(false)}
//         destroyOnClose
//         modalRender={(dom) => (
//           <Form
//             layout="vertical"
//             form={form}
//             name="form_in_modal"
//             initialValues={{
//               modifier: 'public',
//             }}
//             clearOnDestroy
//             onFinish={(values) => onCreate(values)}
//           >
//             {dom}
//           </Form>
//         )}
//       >
//         <Form.Item
//           name="title"
//           label="Title"
//           rules={[
//             {
//               required: true,
//               message: 'Please input the title of collection!',
//             },
//           ]}
//         >
//           <Input />
//         </Form.Item>
//         <Form.Item name="description" label="Description">
//           <Input type="textarea" />
//         </Form.Item>
//         <Form.Item name="modifier" className="collection-create-form_last-form-item">
//           <Radio.Group>
//             <Radio value="public">Public</Radio>
//             <Radio value="private">Private</Radio>
//           </Radio.Group>
//         </Form.Item>
//       </Modal>
//     </>
//   );
// };
// export default App;
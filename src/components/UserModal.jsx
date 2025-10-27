import React, { useState } from 'react';
import { Modal, Form, Input, Button, message } from 'antd';
import { useDispatch } from 'react-redux';
import { createUser, updateUser } from '../store/usersSlice';

const UserModal = ({ visible, onCancel, user = null, isEdit = false }) => {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (values) => {
    setLoading(true);
    try {
      if (isEdit) {
        await dispatch(updateUser({ id: user.id, userData: values })).unwrap();
        message.success('User updated successfully!');
      } else {
        await dispatch(createUser(values)).unwrap();
        message.success('User created successfully!');
      }
      form.resetFields();
      onCancel();
    } catch (error) {
      message.error(error || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    form.resetFields();
    onCancel();
  };

  return (
    <Modal
      title={isEdit ? 'Edit User' : 'Create New User'}
      open={visible}
      onCancel={handleCancel}
      footer={null}
      destroyOnClose
    >
      <Form
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        initialValues={isEdit ? user : {}}
      >
        <Form.Item
          name="firstName"
          label="First Name"
          rules={[
            { required: true, message: 'Please input the first name!' },
            { min: 2, message: 'First name must be at least 2 characters!' }
          ]}
        >
          <Input placeholder="Please enter first name" />
        </Form.Item>

        <Form.Item
          name="lastName"
          label="Last Name"
          rules={[
            { required: true, message: 'Please input the last name!' },
            { min: 2, message: 'Last name must be at least 2 characters!' }
          ]}
        >
          <Input placeholder="Please enter last name" />
        </Form.Item>

        <Form.Item
          name="email"
          label="Email"
          rules={[
            { required: true, message: 'Please input the email!' },
            { type: 'email', message: 'Please enter a valid email!' }
          ]}
        >
          <Input placeholder="Please enter email" />
        </Form.Item>

        <Form.Item
          name="image"
          label="Profile Image Link"
          rules={[
            { required: true, message: 'Please input the profile image link!' },
            { type: 'url', message: 'Please enter a valid URL!' }
          ]}
        >
          <Input placeholder="Please enter profile image link" />
        </Form.Item>

        <Form.Item style={{ marginBottom: 0, textAlign: 'right' }}>
          <Button onClick={handleCancel} style={{ marginRight: 8 }}>
            Cancel
          </Button>
          <Button type="primary" htmlType="submit" loading={loading}>
            Submit
          </Button>
        </Form.Item>
      </Form>
    </Modal>
  );
};

export default UserModal;

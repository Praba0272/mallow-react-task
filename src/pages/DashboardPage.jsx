import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  Table,
  Button,
  Space,
  Popconfirm,
  message,
  Card,
  Typography,
  Row,
  Col,
  Pagination,
  Spin,
  Avatar,
  Input,
  Tabs
} from 'antd';
import {
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
  LogoutOutlined,
  UserOutlined,
  SearchOutlined,
  TableOutlined,
  AppstoreOutlined
} from '@ant-design/icons';
import { fetchUsers, deleteUser, clearError } from '../store/usersSlice';
import { logoutUser } from '../store/authSlice';
import UserModal from '../components/UserModal';
import { calculateSkip, getPaginationInfo } from '../utils/pagination';

const { Title } = Typography;

const { Search } = Input;
const { TabPane } = Tabs;

const DashboardPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { users, loading, error, pagination, deleteLoading } = useSelector((state) => state.users);

  const [isModalVisible, setIsModalVisible] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [activeView, setActiveView] = useState('table');
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [hasMore, setHasMore] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);

  useEffect(() => {
    dispatch(fetchUsers({ skip: 0, limit: 10 }));
  }, [dispatch]);

  useEffect(() => {
    if (error) {
      message.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  useEffect(() => {
    if (searchTerm.trim() === '') {
      setFilteredUsers(users);
    } else {
      const filtered = users.filter(user => 
        user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFilteredUsers(filtered);
    }
  }, [users, searchTerm]);

  useEffect(() => {
    setHasMore(pagination.skip + pagination.limit < pagination.total);
  }, [pagination]);

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate('/login');
  };

  const handleCreateUser = () => {
    setEditingUser(null);
    setIsModalVisible(true);
  };

  const handleEditUser = (user) => {
    setEditingUser(user);
    setIsModalVisible(true);
  };

  const handleDeleteUser = async (id) => {
    try {
      await dispatch(deleteUser(id)).unwrap();
      message.success('User deleted successfully!');
    } catch (error) {
      message.error(error || 'Failed to delete user');
    }
  };

  const handlePageChange = (page) => {
    const skip = calculateSkip(page, pagination.limit);
    dispatch(fetchUsers({ skip, limit: pagination.limit }));
  };

  const handleSearch = (value) => {
    setSearchTerm(value);
  };

  const handleLoadMore = async () => {
    if (loadingMore || !hasMore) return;
    
    setLoadingMore(true);
    try {
      const nextSkip = pagination.skip + pagination.limit;
      await dispatch(fetchUsers({ skip: nextSkip, limit: pagination.limit })).unwrap();
    } catch (error) {
      message.error('Failed to load more users');
    } finally {
      setLoadingMore(false);
    }
  };

  const handleScroll = (e) => {
    const { scrollTop, scrollHeight, clientHeight } = e.target;
    if (scrollHeight - scrollTop === clientHeight && hasMore && !loadingMore) {
      handleLoadMore();
    }
  };

  const columns = [
    {
      title: 'Avatar',
      dataIndex: 'image',
      key: 'avatar',
      width: 80,
      render: (avatar, record) => (
        <Avatar
          src={avatar}
          icon={<UserOutlined />}
          size={40}
        />
      ),
    },
    {
      title: 'Email',
      dataIndex: 'email',
      key: 'email',
    },
    {
      title: 'First Name',
      dataIndex: 'firstName',
      key: 'firstName',
    },
    {
      title: 'Last Name',
      dataIndex: 'lastName',
      key: 'lastName',
    },
    {
      title: 'Action',
      key: 'actions',
      width: 150,
      render: (_, record) => (
        <Space size="small">
          <Button
            type="primary"
            icon={<EditOutlined />}
            size="small"
            onClick={() => handleEditUser(record)}
          >
            Edit
          </Button>
          <Popconfirm
            title="Are you sure you want to delete this user?"
            onConfirm={() => handleDeleteUser(record.id)}
            okText="Yes"
            cancelText="No"
            disabled={deleteLoading}
          >
            <Button
              type="primary"
              danger
              icon={<DeleteOutlined />}
              size="small"
              loading={deleteLoading}
            >
              Delete
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ];

  const UserCard = ({ user }) => {
    const [isHovered, setIsHovered] = useState(false);

    return (
      <Card
        hoverable
        className="user-card"
        style={{
          width: '100%',
          borderRadius: '12px',
          transition: 'all 0.3s ease',
          position: 'relative',
          overflow: 'hidden'
        }}
        bodyStyle={{ padding: '20px', textAlign: 'center' }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div style={{ position: 'relative' }}>
          <Avatar
            src={user.image}
            icon={<UserOutlined />}
            size={80}
            style={{ marginBottom: '16px' }}
          />
          
          {/* Hover overlay with edit/delete buttons */}
          {isHovered && (
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: 'rgba(0, 0, 0, 0.7)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: '12px',
                transition: 'all 0.3s ease'
              }}
            >
              <Space size="large">
                <Button
                  type="primary"
                  shape="circle"
                  icon={<EditOutlined />}
                  size="large"
                  onClick={() => handleEditUser(user)}
                  style={{ backgroundColor: '#1890ff' }}
                />
                <Button
                  type="primary"
                  shape="circle"
                  icon={<DeleteOutlined />}
                  size="large"
                  danger
                  onClick={() => handleDeleteUser(user.id)}
                />
              </Space>
            </div>
          )}
        </div>
        
        <Typography.Title level={4} style={{ margin: '8px 0', fontSize: '16px' }}>
          {user.firstName} {user.lastName}
        </Typography.Title>
        <Typography.Text type="secondary" style={{ fontSize: '14px' }}>
          {user.email}
        </Typography.Text>
      </Card>
    );
  };

  return (
    <div style={{ padding: '24px', minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Header */}
      <Card style={{ marginBottom: '24px' }}>
        <Row justify="space-between" align="middle">
          <Col>
            <Title level={2} style={{ margin: 0 }}>
              Users
            </Title>
          </Col>
          <Col>
            <Space>
              <Search
                placeholder="Search users..."
                allowClear
                onSearch={handleSearch}
                onChange={(e) => handleSearch(e.target.value)}
                style={{ width: 300 }}
                prefix={<SearchOutlined />}
              />
              <Button
                type="primary"
                icon={<PlusOutlined />}
                onClick={handleCreateUser}
                size="large"
              >
                Create User
              </Button>
              <Button
                icon={<LogoutOutlined />}
                onClick={handleLogout}
                size="large"
              >
                Logout
              </Button>
            </Space>
          </Col>
        </Row>
      </Card>

      {/* Main Content */}
      <Card>
        <Tabs
          activeKey={activeView}
          onChange={setActiveView}
          style={{ marginBottom: '16px' }}
        >
          <TabPane
            tab={
              <span>
                <TableOutlined />
                {' '}Table
              </span>
            }
            key="table"
          >
            <Spin spinning={loading}>
              <Table
                columns={columns}
                dataSource={filteredUsers}
                rowKey="id"
                pagination={false}
                scroll={{ x: 600 }}
              />
              
              <div style={{ marginTop: '16px', textAlign: 'center' }}>
                <Pagination
                  current={getPaginationInfo(pagination.skip, pagination.limit, pagination.total).currentPage}
                  total={pagination.total}
                  pageSize={pagination.limit}
                  onChange={handlePageChange}
                  showSizeChanger={false}
                  showQuickJumper
                  showTotal={(total, range) => {
                    const info = getPaginationInfo(pagination.skip, pagination.limit, total);
                    return `${info.startItem}-${info.endItem} of ${total} users`;
                  }}
                />
              </div>
            </Spin>
          </TabPane>
          
          <TabPane
            tab={
              <span>
                <AppstoreOutlined />
                {' '}Card
              </span>
            }
            key="card"
          >
            <div
              style={{
                maxHeight: '70vh',
                overflowY: 'auto',
                padding: '16px 0'
              }}
              onScroll={handleScroll}
            >
              <Row gutter={[16, 16]}>
                {filteredUsers.map((user) => (
                  <Col xs={24} sm={12} md={8} lg={6} xl={4} key={user.id}>
                    <UserCard user={user} />
                  </Col>
                ))}
              </Row>
              
              {loadingMore && (
                <div style={{ textAlign: 'center', padding: '20px' }}>
                  <Spin size="large" />
                </div>
              )}
              
              {!hasMore && filteredUsers.length > 0 && (
                <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
                  No more users to load
                </div>
              )}
            </div>
          </TabPane>
        </Tabs>
      </Card>

      <UserModal
        visible={isModalVisible}
        onCancel={() => setIsModalVisible(false)}
        user={editingUser}
        isEdit={!!editingUser}
      />
    </div>
  );
};

export default DashboardPage;

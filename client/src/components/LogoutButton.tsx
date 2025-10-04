import React from 'react';
import { Button } from 'antd';
import { LogoutOutlined } from '@ant-design/icons';
import { useAppDispatch } from '../redux/hooks';
import { logoutUser } from '../redux/slice/authSlice';

const LogoutButton: React.FC = () => {
  const dispatch = useAppDispatch();

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
    } catch (error) {
        console.error('Logout failed:', error);
    }
  };

  return (
    <Button 
      type="text" 
      danger 
      icon={<LogoutOutlined />}
      onClick={handleLogout}
    >
      Đăng xuất
    </Button>
  );
};

export default LogoutButton;

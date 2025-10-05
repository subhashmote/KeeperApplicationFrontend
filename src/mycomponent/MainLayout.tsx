import React, { useState } from 'react';
import {
  TeamOutlined,
  LogoutOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import { Breadcrumb, Layout, Menu, theme } from 'antd';
import { Outlet, useNavigate } from 'react-router-dom';
import { MdStickyNote2 } from "react-icons/md";
import { MdNoteAdd } from "react-icons/md";
import { MdMood } from "react-icons/md";
import { FaUserDoctor } from "react-icons/fa6";
import { SlCalender } from "react-icons/sl";
import { CgProfile } from "react-icons/cg";
import { IoMdNotifications } from "react-icons/io";
import { BsGraphUpArrow } from "react-icons/bs";

const { Header, Content, Sider } = Layout;

type MenuItem = Required<MenuProps>['items'][number];

function getItem(
  label: React.ReactNode,
  key: React.Key,
  icon?: React.ReactNode,
  children?: MenuItem[],
): MenuItem {
  return {
    key,
    icon,
    children,
    label,
  } as MenuItem;
}

const items: MenuItem[] = [
  getItem('Dashboard', '/main', <BsGraphUpArrow />),
  getItem('Add Note', '/main/add-note', <MdNoteAdd />),
  getItem('My Notes', '/main/my-notes', <MdStickyNote2/>),
  getItem('Mood Analysis', '/main/mood-analysis', <MdMood />),
  getItem('Doctor Consultation', '/main/doctor-consultation', <FaUserDoctor />),
  getItem('Weekly Summary', '/main/weekly-summary', <SlCalender />),
  getItem('Account', 'sub2', <TeamOutlined />, [
    getItem('Profile', '/main/profile',<CgProfile />),
    getItem('Notifications', '/main/notifications',<IoMdNotifications />),
  ]),
  getItem('Logout', 'logout', <LogoutOutlined />), 
];

const MainLayout: React.FC = () => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer },
  } = theme.useToken();

  const navigate = useNavigate();

  const onMenuClick: MenuProps['onClick'] = (e) => {
    if (e.key === 'logout') {
      localStorage.removeItem('Token');
      navigate('/'); 
    } else {
      navigate(e.key); 
    }
  };

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
      >
        <div className="demo-logo-vertical" />
        <Menu
          theme="dark"
          defaultSelectedKeys={['/main/add-note']}
          mode="inline"
          items={items}
          onClick={onMenuClick}
        />
      </Sider>

      <Layout>
        <Header style={{ padding: 0, background: colorBgContainer }} />
        <Content style={{ margin: '0 16px' }}>
          <Breadcrumb style={{ margin: '16px 0' }} />
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};

export default MainLayout;

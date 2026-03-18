'use client';

import React from 'react';
import { Layout, Input, Badge, Avatar, Dropdown, Space, Button, Typography } from 'antd';
import type { MenuProps } from 'antd';
import {
  BellOutlined,
  UserOutlined,
  LogoutOutlined,
  SettingOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  MoonOutlined,
  SunOutlined,
} from '@ant-design/icons';
import { useTranslations } from 'next-intl';
import { useAuth } from '@/hooks/useAuth';
import { useTenant } from '@/hooks/useTenant';
import { useTheme } from '@/components/ui/ThemeProvider';
import { useHydration } from '@/hooks/useHydration';

const { Header } = Layout;
const { Text } = Typography;

interface AppHeaderProps {
  collapsed: boolean;
  onToggleCollapse: () => void;
}

export function AppHeader({ collapsed, onToggleCollapse }: AppHeaderProps) {
  const t = useTranslations();
  const { user, logout } = useAuth();
  const { tenantName } = useTenant();
  const { mode, toggleTheme } = useTheme();
  const hydrated = useHydration();

  const userMenuItems: MenuProps['items'] = [
    {
      key: 'profile',
      icon: <UserOutlined />,
      label: user?.fullName ?? 'Profile',
      disabled: true,
    },
    { type: 'divider' },
    {
      key: 'settings',
      icon: <SettingOutlined />,
      label: t('menu.settings'),
    },
    {
      key: 'logout',
      icon: <LogoutOutlined />,
      label: t('auth.logout'),
      danger: true,
    },
  ];

  const handleUserMenuClick: MenuProps['onClick'] = ({ key }) => {
    if (key === 'logout') {
      logout();
    }
  };

  return (
    <Header
      className="flex items-center justify-between px-4 border-b"
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 40,
        background: mode === 'dark' ? '#141414' : '#fff',
        borderColor: mode === 'dark' ? '#434343' : '#f0f0f0',
      }}
    >
      {/* Left side: collapse button + tenant name */}
      <div className="flex items-center gap-3">
        <Button
          type="text"
          icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={onToggleCollapse}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        />
        {tenantName && (
          <Text strong className="text-base hidden sm:inline">
            {tenantName}
          </Text>
        )}
      </div>

      {/* Center: global search */}
      <div className="flex-1 max-w-md mx-4">
        <Input.Search
          placeholder={t('common.search')}
          allowClear
          style={{ width: '100%' }}
          aria-label={t('common.search')}
        />
      </div>

      {/* Right side: theme toggle, notifications, user */}
      <Space size="middle">
        <Button
          type="text"
          icon={mode === 'dark' ? <SunOutlined /> : <MoonOutlined />}
          onClick={toggleTheme}
          aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
        />

        <Badge count={3} size="small">
          <Button
            type="text"
            icon={<BellOutlined />}
            aria-label={t('notifications.title')}
          />
        </Badge>

        <Dropdown
          menu={{ items: userMenuItems, onClick: handleUserMenuClick }}
          trigger={['click']}
          placement="bottomRight"
        >
          <button
            className="flex items-center gap-2 cursor-pointer border-0 bg-transparent p-1 rounded hover:bg-gray-100"
            aria-label="User menu"
          >
            <Avatar size="small" icon={<UserOutlined />} src={user?.avatarUrl} />
            <span className="hidden md:inline text-sm">
              {hydrated ? (user?.fullName ?? 'User') : 'User'}
            </span>
          </button>
        </Dropdown>
      </Space>
    </Header>
  );
}

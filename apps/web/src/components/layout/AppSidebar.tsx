'use client';

import React, { useMemo } from 'react';
import { Layout, Menu } from 'antd';
import type { MenuProps } from 'antd';
import { usePathname, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { sidebarMenuItems } from '@/config/menu';
import { useAuthStore } from '@/stores/authStore';
import { useTenantStore } from '@/stores/tenantStore';
import { useHydration } from '@/hooks/useHydration';

const { Sider } = Layout;

interface AppSidebarProps {
  collapsed: boolean;
  onCollapse: (collapsed: boolean) => void;
}

type AntMenuItem = Required<MenuProps>['items'][number];

export function AppSidebar({ collapsed, onCollapse }: AppSidebarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('menu');
  const hydrated = useHydration();
  const user = useAuthStore((s) => s.user);
  const tenant = useTenantStore((s) => s.tenant);

  // Translation key map for menu items
  const translationKeys: Record<string, string> = {
    dashboard: 'dashboard',
    patients: 'patients',
    appointments: 'appointments',
    emr: 'emr',
    pharmacy: 'pharmacy',
    laboratory: 'laboratory',
    imaging: 'imaging',
    billing: 'billing',
    inventory: 'inventory',
    reports: 'reports',
    admin: 'admin',
    'admin-users': 'users',
    'admin-roles': 'roles',
    'admin-settings': 'settings',
    compliance: 'compliance',
  };

  const menuItems: AntMenuItem[] = useMemo(() => {
    const userRoles = hydrated ? (user?.roles ?? []) : [];
    const enabledModules = hydrated ? (tenant?.modules ?? []) : [];

    return sidebarMenuItems
      .filter((item) => {
        // Filter by module availability
        if (item.module && enabledModules.length > 0 && !enabledModules.includes(item.module)) {
          return false;
        }
        // Filter by role — skip role check if no user (demo mode shows all)
        if (item.roles && item.roles.length > 0 && userRoles.length > 0) {
          return item.roles.some((role) => (userRoles as string[]).includes(role));
        }
        return true;
      })
      .map((item) => ({
        key: item.key,
        icon: item.icon,
        label: translationKeys[item.key] ? t(translationKeys[item.key] as 'dashboard') : item.label,
        children: item.children?.map((child) => ({
          key: child.key,
          label: translationKeys[child.key]
            ? t(translationKeys[child.key] as 'dashboard')
            : child.label,
        })),
      }));
  }, [hydrated, user?.roles, tenant?.modules, t]);

  // Determine selected key from pathname
  const selectedKey = useMemo(() => {
    // Remove locale prefix from pathname
    const path = pathname.replace(/^\/(vi|en)/, '') || '/';

    for (const item of sidebarMenuItems) {
      if (item.children) {
        for (const child of item.children) {
          if (child.path && path.startsWith(child.path)) return child.key;
        }
      }
      if (item.path === '/' && path === '/') return item.key;
      if (item.path && item.path !== '/' && path.startsWith(item.path)) return item.key;
    }
    return 'dashboard';
  }, [pathname]);

  const handleMenuClick: MenuProps['onClick'] = ({ key }) => {
    // Find the path for the clicked menu item
    for (const item of sidebarMenuItems) {
      if (item.key === key && item.path) {
        router.push(item.path);
        return;
      }
      if (item.children) {
        for (const child of item.children) {
          if (child.key === key && child.path) {
            router.push(child.path);
            return;
          }
        }
      }
    }
  };

  return (
    <Sider
      collapsible
      collapsed={collapsed}
      onCollapse={onCollapse}
      width={256}
      collapsedWidth={80}
      className="h-screen fixed left-0 top-0 bottom-0 z-50"
      style={{ overflow: 'auto' }}
    >
      {/* Logo area */}
      <div className="flex items-center justify-center h-14 border-b border-white/10">
        {collapsed ? (
          <span className="text-white text-xl font-bold">E</span>
        ) : (
          <span className="text-white text-lg font-semibold tracking-wide">EMR SaaS</span>
        )}
      </div>

      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[selectedKey]}
        items={menuItems}
        onClick={handleMenuClick}
        style={{ borderRight: 0 }}
      />
    </Sider>
  );
}

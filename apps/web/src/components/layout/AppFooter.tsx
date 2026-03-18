'use client';

import React from 'react';
import { Layout, Typography } from 'antd';

const { Footer } = Layout;
const { Text } = Typography;

export function AppFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <Footer className="text-center py-3">
      <Text type="secondary" className="text-xs">
        EMR SaaS &copy; {currentYear} — He thong Benh an Dien tu
      </Text>
    </Footer>
  );
}

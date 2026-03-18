import type { ThemeConfig } from 'antd';

export const lightTheme: ThemeConfig = {
  token: {
    // Primary blue - medical/healthcare
    colorPrimary: '#1677ff',
    colorSuccess: '#52c41a',
    colorWarning: '#faad14',
    colorError: '#ff4d4f',
    colorInfo: '#1677ff',

    // Typography
    fontFamily:
      "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
    fontSize: 14,

    // Border radius
    borderRadius: 6,

    // Layout
    colorBgContainer: '#ffffff',
    colorBgLayout: '#f5f5f5',
  },
  components: {
    Layout: {
      headerBg: '#ffffff',
      headerHeight: 56,
      siderBg: '#001529',
    },
    Menu: {
      darkItemBg: '#001529',
      darkItemSelectedBg: '#1677ff',
      darkItemHoverBg: 'rgba(255, 255, 255, 0.08)',
      itemHeight: 44, // Touch target >= 44px for clinical use
    },
    Button: {
      controlHeight: 36,
    },
    Table: {
      headerBg: '#fafafa',
      rowHoverBg: '#f0f5ff',
    },
    Form: {
      itemMarginBottom: 16,
    },
    Card: {
      borderRadiusLG: 8,
    },
  },
};

export const darkTheme: ThemeConfig = {
  token: {
    ...lightTheme.token,
    colorBgContainer: '#141414',
    colorBgLayout: '#000000',
    colorBgElevated: '#1f1f1f',
    colorText: 'rgba(255, 255, 255, 0.85)',
    colorTextSecondary: 'rgba(255, 255, 255, 0.65)',
    colorBorder: '#434343',
  },
  components: {
    ...lightTheme.components,
    Layout: {
      headerBg: '#141414',
      headerHeight: 56,
      siderBg: '#001529',
    },
  },
};

/**
 * Clinical severity colors used across the application
 */
export const clinicalColors = {
  critical: '#cf1322',
  urgent: '#d46b08',
  warning: '#d4b106',
  info: '#0958d9',
  normal: '#389e0d',
} as const;

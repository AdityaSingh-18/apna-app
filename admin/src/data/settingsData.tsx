import type {
    AdminProfileSettings,
    AppConfigSettings,
    NotificationSettings,
    SecuritySettings,
} from '../types/settings';

export const adminProfileSettings: AdminProfileSettings = {
    name: 'Admin User',
    email: 'admin@apnaapp.com',
    role: 'Campaign Admin',
    phone: '+91 98765 43210',
};

export const appConfigSettings: AppConfigSettings = {
    campaignName: 'Apna App Campaign',
    constituency: 'Sheo',
    candidateName: 'Ravindra Singh Bhati',
    defaultLanguage: 'English',
    dataRefreshMode: 'Manual',
};

export const notificationSettings: NotificationSettings = {
    criticalBoothAlerts: true,
    sentimentAlerts: true,
    voterUploadAlerts: false,
    dailySummary: true,
};

export const securitySettings: SecuritySettings = {
    twoFactorAuth: false,
    sessionTimeout: '30 minutes',
    lastPasswordChanged: '12 days ago',
};

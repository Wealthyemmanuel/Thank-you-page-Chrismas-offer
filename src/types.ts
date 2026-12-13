export interface LeadInfo {
  name: string;
  email: string;
  phone?: string;
  submittedAt?: string;
}

export type FunnelPage = 'thank-you' | 'optin';

export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

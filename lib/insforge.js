import { createClient } from '@insforge/sdk';

const INSFORGE_BASE_URL = import.meta.env.VITE_INSFORGE_BASE_URL || 'https://682p5d3q.us-east.insforge.app';
const INSFORGE_ANON_KEY = import.meta.env.VITE_INSFORGE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3OC0xMjM0LTU2NzgtOTBhYi1jZGVmMTIzNDU2NzgiLCJlbWFpbCI6ImFub25AaW5zZm9yZ2UuY29tIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzE1OTk2NDR9.X8wvpfx2WXyrpSBCefXhszlH3QfJwjWQhcrrYXHUi1w';

export const insforge = createClient({
    baseUrl: INSFORGE_BASE_URL,
    anonKey: INSFORGE_ANON_KEY,
});

export const ADMIN_EMAIL = 'santhoshthiruganasekaran@gmail.com';

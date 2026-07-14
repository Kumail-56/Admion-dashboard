/**
 * Seed data for the dashboard. Realistic SaaS-style records used across all
 * pages. In production with Firebase configured, these would be replaced by
 * Firestore queries; the shapes are kept identical so pages don't change.
 */

export interface AppUser {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: 'Admin' | 'Manager' | 'Editor' | 'Viewer' | 'Customer';
  status: 'Active' | 'Invited' | 'Suspended';
  joined: string; // ISO
  lastActive: string; // ISO
  location: string;
  spend: number;
  orders: number;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  stock: number;
  rating: number;
  reviews: number;
  image: string;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

export interface Order {
  id: string;
  customer: string;
  customerAvatar: string;
  email: string;
  product: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Refunded' | 'Failed';
  date: string; // ISO
  channel: 'Web' | 'Mobile' | 'API' | 'POS';
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  status: 'Backlog' | 'In Progress' | 'Review' | 'Done';
  assignee: string;
  assigneeAvatar: string;
  dueDate: string;
  progress: number;
  tags: string[];
}

export interface NotificationItem {
  id: string;
  type: 'order' | 'user' | 'system' | 'message' | 'alert' | 'billing' | 'payment';
  title: string;
  description: string;
  time: string;
  read: boolean;
}

export interface Message {
  id: string;
  sender: string;
  avatar: string;
  preview: string;
  time: string;
  unread: boolean;
  online: boolean;
}

export interface Invoice {
  id: string;
  number: string;
  client: string;
  clientAvatar: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue' | 'Draft';
  issued: string;
  due: string;
}

export interface ActivityLog {
  id: string;
  actor: string;
  action: string;
  target: string;
  time: string;
  type: 'create' | 'update' | 'delete' | 'login' | 'payment';
}

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // ISO date
  time: string;
  type: 'meeting' | 'deadline' | 'review' | 'personal';
  attendees: string[];
}

const AVATARS = [
  'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=120',
  'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=120',
  'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=120',
  'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=120',
  'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=120',
  'https://images.pexels.com/photos/1681010/pexels-photo-1681010.jpeg?auto=compress&cs=tinysrgb&w=120',
  'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=120',
  'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=120',
];

const FIRST = ['Ava', 'Liam', 'Mia', 'Noah', 'Zoe', 'Ethan', 'Aria', 'Lucas', 'Ivy', 'Leo', 'Maya', 'Kai', 'Nora', 'Finn', 'Luna', 'Owen', 'Ruby', 'Jude', 'Cora', 'Theo'];
const LAST = ['Chen', 'Patel', 'Rivera', 'Nakamura', 'Okafor', 'Schmidt', 'Rossi', 'Kim', 'Haddad', 'Volkov', 'Mendez', 'Lindqvist', 'Bauer', 'Costa', 'Singh', 'Park', 'Dubois', 'Ahmed', 'Walsh', 'Ito'];
const COMPANIES = ['Northwind', 'Acme', 'Globex', 'Initech', 'Umbra', 'Soylent', 'Hooli', 'Pied Piper', 'Stark', 'Wayne'];

function pick<T>(arr: T[], i: number): T {
  return arr[i % arr.length];
}
function fullName(i: number) {
  return `${pick(FIRST, i)} ${pick(LAST, i * 3 + 1)}`;
}
function daysAgo(n: number) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString();
}
function daysAhead(n: number) {
  const d = new Date();
  d.setDate(d.getDate() + n);
  return d.toISOString();
}

export const users: AppUser[] = Array.from({ length: 48 }, (_, i) => {
  const name = fullName(i);
  const roles: AppUser['role'][] = ['Admin', 'Manager', 'Editor', 'Viewer', 'Customer'];
  const statuses: AppUser['status'][] = ['Active', 'Active', 'Active', 'Invited', 'Suspended'];
  return {
    id: `usr_${1000 + i}`,
    name,
    email: `${name.toLowerCase().replace(/ /g, '.')}@${pick(COMPANIES, i).toLowerCase()}.com`,
    avatar: pick(AVATARS, i),
    role: pick(roles, i % 5),
    status: pick(statuses, i % 5),
    joined: daysAgo(i * 7 + 3),
    lastActive: daysAgo(i % 14),
    location: pick(['San Francisco, US', 'London, UK', 'Berlin, DE', 'Tokyo, JP', 'Sydney, AU', 'Toronto, CA', 'São Paulo, BR', 'Mumbai, IN'], i),
    spend: Math.round(200 + (i * 137) % 4800),
    orders: (i * 3) % 24,
  };
});

const PRODUCT_NAMES = [
  ['Aurora Headphones', 'Audio'],
  ['Nimbus Laptop Stand', 'Accessories'],
  ['Vertex Mechanical Keyboard', 'Accessories'],
  ['Pulse Smart Watch', 'Wearables'],
  ['Echo Bluetooth Speaker', 'Audio'],
  ['Flux USB-C Hub', 'Accessories'],
  ['Orbit Wireless Mouse', 'Accessories'],
  ['Lumen Desk Lamp', 'Home'],
  ['Drift VR Headset', 'Gaming'],
  ['Cascade Water Bottle', 'Lifestyle'],
  ['Forge Gaming Chair', 'Gaming'],
  ['Mesa Standing Desk', 'Home'],
  ['Terra Plant Pot', 'Lifestyle'],
  ['Nova Webcam 4K', 'Accessories'],
  ['Halo Ring Light', 'Accessories'],
  ['Stride Running Shoes', 'Lifestyle'],
  ['Quartz Coffee Grinder', 'Home'],
  ['Beacon Smart Lock', 'Home'],
  ['Ridge Backpack', 'Lifestyle'],
  ['Cinder Drone Pro', 'Gaming'],
];

export const products: Product[] = PRODUCT_NAMES.map(([name, category], i) => {
  const stock = (i * 17) % 120;
  const status: Product['status'] = stock === 0 ? 'Out of Stock' : stock < 15 ? 'Low Stock' : 'In Stock';
  return {
    id: `prd_${200 + i}`,
    name,
    category,
    price: Math.round((29 + (i * 43) % 420) * 100) / 100,
    stock,
    rating: Math.round((3.4 + (i % 16) / 10) * 10) / 10,
    reviews: (i * 23) % 480,
    image: `https://images.pexels.com/photos/${pick([
      '3394650', '3394666', '788946', '205426', '3570519', '3781338', '296301', '333044', '777001', '3781338'
    ], i)}_pexels-photo-${pick(['3394650', '3394666', '788946', '205426', '3570519'], i)}.jpeg?auto=compress&cs=tinysrgb&w=400`,
    status,
  };
});

export const orders: Order[] = Array.from({ length: 36 }, (_, i) => {
  const u = users[i % users.length];
  const statuses: Order['status'][] = ['Paid', 'Paid', 'Paid', 'Pending', 'Refunded', 'Failed'];
  const channels: Order['channel'][] = ['Web', 'Mobile', 'API', 'POS'];
  return {
    id: `ord_${5000 + i}`,
    customer: u.name,
    customerAvatar: u.avatar,
    email: u.email,
    product: pick(PRODUCT_NAMES, i)[0],
    amount: Math.round((20 + (i * 53) % 980) * 100) / 100,
    status: pick(statuses, i % 6),
    date: daysAgo(i % 30),
    channel: pick(channels, i % 4),
  };
});

export const invoices: Invoice[] = Array.from({ length: 24 }, (_, i) => {
  const u = users[(i * 2) % users.length];
  const statuses: Invoice['status'][] = ['Paid', 'Pending', 'Overdue', 'Draft'];
  return {
    id: `inv_${800 + i}`,
    number: `INV-2025-${String(1000 + i).padStart(4, '0')}`,
    client: pick(COMPANIES, i) + ' LLC',
    clientAvatar: u.avatar,
    amount: Math.round((120 + (i * 211) % 5200) * 100) / 100,
    status: pick(statuses, i % 4),
    issued: daysAgo(i * 5 + 1),
    due: daysAhead((i % 20) - 5),
  };
});

export const tasks: Task[] = [
  { id: 'tsk_1', title: 'Finalize Q3 marketing budget', description: 'Allocate spend across paid, organic, and events for Q3.', priority: 'High', status: 'In Progress', assignee: 'Ava Chen', assigneeAvatar: AVATARS[0], dueDate: daysAhead(2), progress: 65, tags: ['Finance', 'Marketing'] },
  { id: 'tsk_2', title: 'Review onboarding flow with design', description: 'Walk through new sign-up funnel and identify drop-off points.', priority: 'Urgent', status: 'Review', assignee: 'Liam Patel', assigneeAvatar: AVATARS[1], dueDate: daysAhead(1), progress: 90, tags: ['Product', 'Design'] },
  { id: 'tsk_3', title: 'Ship billing v2 API endpoints', description: 'Migrate invoice generation to the new service.', priority: 'High', status: 'In Progress', assignee: 'Mia Rivera', assigneeAvatar: AVATARS[2], dueDate: daysAhead(4), progress: 40, tags: ['Engineering', 'Billing'] },
  { id: 'tsk_4', title: 'Update privacy policy for EU launch', description: 'Legal review of GDPR updates and cookie consent.', priority: 'Medium', status: 'Backlog', assignee: 'Noah Nakamura', assigneeAvatar: AVATARS[3], dueDate: daysAhead(9), progress: 10, tags: ['Legal', 'Compliance'] },
  { id: 'tsk_5', title: 'Customer NPS follow-up calls', description: 'Reach out to detractors from the April survey.', priority: 'Low', status: 'Done', assignee: 'Zoe Okafor', assigneeAvatar: AVATARS[4], dueDate: daysAgo(2), progress: 100, tags: ['Customer Success'] },
  { id: 'tsk_6', title: 'Migrate analytics to new pipeline', description: 'Move event ingestion to the new warehouse.', priority: 'Medium', status: 'In Progress', assignee: 'Ethan Schmidt', assigneeAvatar: AVATARS[5], dueDate: daysAhead(6), progress: 55, tags: ['Data', 'Engineering'] },
  { id: 'tsk_7', title: 'Prepare board deck for July', description: 'Compile metrics, narrative, and asks for the board meeting.', priority: 'Urgent', status: 'Backlog', assignee: 'Aria Rossi', assigneeAvatar: AVATARS[6], dueDate: daysAhead(3), progress: 20, tags: ['Leadership'] },
  { id: 'tsk_8', title: 'Refresh brand guidelines doc', description: 'Update logo usage and color tokens after rebrand.', priority: 'Low', status: 'Done', assignee: 'Lucas Kim', assigneeAvatar: AVATARS[7], dueDate: daysAgo(5), progress: 100, tags: ['Design', 'Brand'] },
  { id: 'tsk_9', title: 'Investigate checkout latency spike', description: 'p95 latency jumped 40% on EU checkout this week.', priority: 'Urgent', status: 'In Progress', assignee: 'Ivy Haddad', assigneeAvatar: AVATARS[0], dueDate: daysAhead(0), progress: 75, tags: ['Engineering', 'SRE'] },
  { id: 'tsk_10', title: 'Plan partner summit agenda', description: 'Draft sessions and confirm speakers for October summit.', priority: 'Medium', status: 'Backlog', assignee: 'Leo Volkov', assigneeAvatar: AVATARS[1], dueDate: daysAhead(14), progress: 5, tags: ['Partnerships', 'Events'] },
];

export const notifications: NotificationItem[] = [
  { id: 'n1', type: 'order', title: 'New order #ord_5035', description: 'Ava Chen placed a $342.50 order', time: '2m ago', read: false },
  { id: 'n2', type: 'user', title: 'New user registered', description: 'Mia Rivera joined as a Customer', time: '12m ago', read: false },
  { id: 'n3', type: 'alert', title: 'Low stock alert', description: 'Pulse Smart Watch is down to 4 units', time: '38m ago', read: false },
  { id: 'n4', type: 'payment', title: 'Payment received', description: 'Invoice INV-2025-1003 was paid ($1,240.00)', time: '1h ago', read: true },
  { id: 'n5', type: 'message', title: 'New message from Liam Patel', description: '“Can we sync on the Q3 budget tomorrow?”', time: '2h ago', read: true },
  { id: 'n6', type: 'system', title: 'Weekly report ready', description: 'Your analytics summary for last week is available', time: '5h ago', read: true },
  { id: 'n7', type: 'billing', title: 'Subscription renewed', description: 'Globex LLC renewed the Pro plan', time: '8h ago', read: true },
];

export const messages: Message[] = [
  { id: 'm1', sender: 'Ava Chen', avatar: AVATARS[0], preview: 'Hey, can you review the Q3 budget draft when you get a chance?', time: '2m', unread: true, online: true },
  { id: 'm2', sender: 'Liam Patel', avatar: AVATARS[1], preview: 'The new design tokens are merged — take a look.', time: '14m', unread: true, online: true },
  { id: 'm3', sender: 'Mia Rivera', avatar: AVATARS[2], preview: 'Billing v2 is deployed to staging.', time: '1h', unread: false, online: true },
  { id: 'm4', sender: 'Noah Nakamura', avatar: AVATARS[3], preview: 'Legal sent back the privacy doc with comments.', time: '3h', unread: false, online: false },
  { id: 'm5', sender: 'Zoe Okafor', avatar: AVATARS[4], preview: 'NPS follow-ups are done — summary in the doc.', time: '5h', unread: false, online: false },
  { id: 'm6', sender: 'Ethan Schmidt', avatar: AVATARS[5], preview: 'Analytics migration is 55% through, on track.', time: '6h', unread: false, online: true },
];

export const activity: ActivityLog[] = [
  { id: 'a1', actor: 'Ava Chen', action: 'created', target: 'order #ord_5035', time: '2m ago', type: 'create' },
  { id: 'a2', actor: 'Mia Rivera', action: 'updated', target: 'billing settings', time: '18m ago', type: 'update' },
  { id: 'a3', actor: 'System', action: 'processed', target: 'payment INV-2025-1003', time: '1h ago', type: 'payment' },
  { id: 'a4', actor: 'Liam Patel', action: 'logged in', target: 'from San Francisco', time: '1h ago', type: 'login' },
  { id: 'a5', actor: 'Noah Nakamura', action: 'deleted', target: 'draft report Q2-old', time: '3h ago', type: 'delete' },
  { id: 'a6', actor: 'Zoe Okafor', action: 'completed', target: 'task “NPS follow-up”', time: '5h ago', type: 'update' },
  { id: 'a7', actor: 'Ethan Schmidt', action: 'created', target: 'migration ticket #482', time: '6h ago', type: 'create' },
];

// ---- Aggregated analytics series ----

export const revenueSeries = [
  { month: 'Jan', revenue: 42000, target: 40000, orders: 320 },
  { month: 'Feb', revenue: 48500, target: 45000, orders: 360 },
  { month: 'Mar', revenue: 51200, target: 50000, orders: 388 },
  { month: 'Apr', revenue: 47800, target: 52000, orders: 351 },
  { month: 'May', revenue: 58300, target: 55000, orders: 422 },
  { month: 'Jun', revenue: 64100, target: 60000, orders: 468 },
  { month: 'Jul', revenue: 71200, target: 65000, orders: 510 },
  { month: 'Aug', revenue: 68400, target: 68000, orders: 492 },
  { month: 'Sep', revenue: 76300, target: 72000, orders: 548 },
  { month: 'Oct', revenue: 82100, target: 78000, orders: 590 },
  { month: 'Nov', revenue: 88700, target: 82000, orders: 634 },
  { month: 'Dec', revenue: 94500, target: 88000, orders: 678 },
];

export const userGrowthSeries = [
  { month: 'Jan', users: 1200, new: 180 },
  { month: 'Feb', users: 1480, new: 280 },
  { month: 'Mar', users: 1820, new: 340 },
  { month: 'Apr', users: 2150, new: 330 },
  { month: 'May', users: 2580, new: 430 },
  { month: 'Jun', users: 3120, new: 540 },
  { month: 'Jul', users: 3680, new: 560 },
  { month: 'Aug', users: 4210, new: 530 },
  { month: 'Sep', users: 4860, new: 650 },
  { month: 'Oct', users: 5520, new: 660 },
  { month: 'Nov', users: 6240, new: 720 },
  { month: 'Dec', users: 7080, new: 840 },
];

export const trafficSeries = [
  { day: 'Mon', organic: 4200, direct: 2100, referral: 980, social: 1400 },
  { day: 'Tue', organic: 4600, direct: 2300, referral: 1100, social: 1600 },
  { day: 'Wed', organic: 5100, direct: 2600, referral: 1050, social: 1800 },
  { day: 'Thu', organic: 4800, direct: 2400, referral: 1200, social: 1700 },
  { day: 'Fri', organic: 5600, direct: 2900, referral: 1300, social: 2200 },
  { day: 'Sat', organic: 3900, direct: 1800, referral: 760, social: 2800 },
  { day: 'Sun', organic: 3400, direct: 1600, referral: 680, social: 2400 },
];

export const deviceBreakdown = [
  { name: 'Desktop', value: 48, color: '#10b981' },
  { name: 'Mobile', value: 38, color: '#3b82f6' },
  { name: 'Tablet', value: 10, color: '#f59e0b' },
  { name: 'Other', value: 4, color: '#94a3b8' },
];

export const countryBreakdown = [
  { name: 'United States', value: 32, color: '#10b981' },
  { name: 'United Kingdom', value: 18, color: '#3b82f6' },
  { name: 'Germany', value: 14, color: '#f59e0b' },
  { name: 'Japan', value: 12, color: '#ef4444' },
  { name: 'Australia', value: 10, color: '#8b5cf6' },
  { name: 'Other', value: 14, color: '#94a3b8' },
];

export const browserBreakdown = [
  { name: 'Chrome', value: 58, color: '#10b981' },
  { name: 'Safari', value: 22, color: '#3b82f6' },
  { name: 'Firefox', value: 10, color: '#f59e0b' },
  { name: 'Edge', value: 7, color: '#06b6d4' },
  { name: 'Other', value: 3, color: '#94a3b8' },
];

export const salesByCategory = [
  { category: 'Audio', sales: 18400 },
  { category: 'Accessories', sales: 24200 },
  { category: 'Wearables', sales: 15600 },
  { category: 'Gaming', sales: 12800 },
  { category: 'Home', sales: 9400 },
  { category: 'Lifestyle', sales: 6200 },
];

export const conversionFunnel = [
  { stage: 'Visitors', value: 48200, rate: 100 },
  { stage: 'Sign-ups', value: 12400, rate: 25.7 },
  { stage: 'Trials', value: 6800, rate: 14.1 },
  { stage: 'Paid', value: 3120, rate: 6.5 },
];

export const calendarEvents: CalendarEvent[] = [
  { id: 'e1', title: 'Q3 Budget Review', date: new Date(new Date().setDate(new Date().getDate() + 1)).toISOString().slice(0, 10), time: '10:00', type: 'meeting', attendees: ['Ava Chen', 'Liam Patel'] },
  { id: 'e2', title: 'Design Critique', date: new Date().toISOString().slice(0, 10), time: '14:30', type: 'review', attendees: ['Mia Rivera', 'Noah Nakamura'] },
  { id: 'e3', title: 'Board Meeting', date: new Date(new Date().setDate(new Date().getDate() + 3)).toISOString().slice(0, 10), time: '09:00', type: 'meeting', attendees: ['Aria Rossi', 'Ethan Schmidt'] },
  { id: 'e4', title: 'Billing v2 Launch', date: new Date(new Date().setDate(new Date().getDate() + 5)).toISOString().slice(0, 10), time: '12:00', type: 'deadline', attendees: ['Mia Rivera'] },
  { id: 'e5', title: 'Partner Summit Prep', date: new Date(new Date().setDate(new Date().getDate() + 8)).toISOString().slice(0, 10), time: '15:00', type: 'meeting', attendees: ['Leo Volkov'] },
  { id: 'e6', title: 'Dentist', date: new Date(new Date().setDate(new Date().getDate() - 2)).toISOString().slice(0, 10), time: '08:00', type: 'personal', attendees: ['You'] },
];

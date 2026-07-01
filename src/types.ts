/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type UserRole = 'guest' | 'registered' | 'premium' | 'admin';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  dailyOperationsCount: number;
  maxDailyOperations: number;
  joinedDate: string;
  avatarUrl?: string;
}

export type ToolCategory = 'document' | 'image';

export interface ToolDefinition {
  id: string;
  name: string;
  category: ToolCategory;
  description: string;
  iconName: string; // reference to Lucide icon string
  badge?: string;
  premiumOnly?: boolean;
}

export interface ConversionHistoryItem {
  id: string;
  userId: string;
  toolId: string;
  toolName: string;
  timestamp: string; // ISO String
  inputFiles: { name: string; size: number }[];
  outputName: string;
  outputSize: number;
  status: 'completed' | 'failed';
  downloadUrl?: string;
  category: ToolCategory;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  image: string;
  readTime: string;
}

export interface InvoiceItem {
  id: string;
  date: string;
  amount: number;
  plan: string;
  status: 'paid' | 'pending' | 'failed';
  pdfUrl?: string;
}

export interface AdminStats {
  totalUsers: number;
  totalConversions: number;
  premiumUsers: number;
  conversionsToday: number;
  conversionSpeedMs: number;
  serverLoad: number;
  systemStatus: 'healthy' | 'degraded' | 'maintenance';
}

export interface SystemLog {
  id: string;
  timestamp: string;
  level: 'info' | 'warning' | 'error';
  message: string;
  category: string;
}

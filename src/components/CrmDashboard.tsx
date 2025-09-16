import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { LeadManagement } from './LeadManagement';
import { LeadAutomation } from './LeadAutomation';
import {
  InboxSection,
  WebsiteSettingsSection,
  LandingPageSection,
  MediaPluginsSection,
  DomainEmailSection,
  PaymentGatewaySection,
  SettingsSection,
  ShopSection
} from './PartnerSections';
import {
  BarChart3,
  Users,
  Mail,
  Settings,
  Globe,
  CreditCard,
  ShoppingBag,
  MessageSquare,
  Zap,
  Check,
  ChevronRight,
  Menu,
  X,
  UserPlus,
  Badge,
  TrendingUp,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { authApi } from '../services/api';
import { DashboardStats, User as UserType } from '../types';
import { toast } from 'sonner';
import { Progress } from './ui/progress';
import { Button } from './ui/button';

export function CrmDashboard() {
  const { user, token, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [currentUser, setCurrentUser] = useState<UserType | null>(user);
  const [isLoading, setIsLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3, status: null },
    { id: 'lead-management', label: 'Lead Management', icon: Users, status: null },
    { id: 'lead-automation', label: 'Lead Automation', icon: Zap, status: null },
    { id: 'inbox', label: 'Inbox', icon: MessageSquare, status: null },
    { id: 'website-setting', label: 'Website setting', icon: Globe, status: 'completed' },
    { id: 'landing-page', label: 'Landing page setting', icon: Settings, status: null },
    { id: 'media-plugins', label: 'Media plugins', icon: Settings, status: null },
    { id: 'domain-email', label: 'Domain & Email setup', icon: Mail, status: 'completed' },
    { id: 'payment-gateway', label: 'Payment gateway', icon: CreditCard, status: null },
    { id: 'settings', label: 'Settings', icon: Settings, status: null },
    { id: 'shop', label: 'Shop', icon: ShoppingBag, status: null },
  ];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [dashboardStats, userProfile] = await Promise.all([
          authApi.getDashboardStats(token),
          authApi.getCurrentUser(token),
        ]);
        setStats(dashboardStats);
        if (userProfile) setCurrentUser(userProfile);
      } catch (error) {
        toast.error('Failed to load dashboard data');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [token]);

  if (isLoading) {
    return <p className="p-6">Loading...</p>;
  }

  if (!currentUser) {
    return <p className="p-6 text-red-500">User not found.</p>;
  }

  return (
     <div className="h-full flex gap-6">
      {/* Sidebar Navigation */}
      <div className="w-80 flex-shrink-0">
        <Card className="h-fit card-hover shadow-lg">
          <CardHeader className="pb-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-t-lg">
            <CardTitle className="text-center">CRM FOR PARTNERS</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <nav className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center justify-between px-4 py-3 text-left rounded-none border-none transition-all duration-200 ${
                      activeTab === item.id 
                        ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-md' 
                        : 'bg-gray-900 text-white hover:bg-gray-800 hover:shadow-sm'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <Icon className="w-4 h-4" />
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      {item.status === 'completed' && (
                        <div className="w-5 h-5 bg-green-500 rounded-full flex items-center justify-center animate-scale-in">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                      <ChevronRight className="w-4 h-4 opacity-50" />
                    </div>
                  </button>
                );
              })}
            </nav>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <div className="flex-1 space-y-6 overflow-auto">
        {activeTab === 'dashboard' && (
          <>
            {/* Stats Grid */}
           

            {/* Recent Leads */}
           

            {/* Progress Tracking */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Setup Progress</CardTitle>
                  <CardDescription>Complete your CRM setup</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Website Settings</span>
                      <span>Completed</span>
                    </div>
                    <Progress value={100} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Domain & Email Setup</span>
                      <span>Completed</span>
                    </div>
                    <Progress value={100} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Payment Gateway</span>
                      <span>65%</span>
                    </div>
                    <Progress value={65} className="h-2" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Lead Automation</span>
                      <span>30%</span>
                    </div>
                    <Progress value={30} className="h-2" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common tasks and shortcuts</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start" variant="outline">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Add New Lead
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Mail className="w-4 h-4 mr-2" />
                    Send Email Campaign
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Zap className="w-4 h-4 mr-2" />
                    Setup Automation
                  </Button>
                  <Button className="w-full justify-start" variant="outline">
                    <Settings className="w-4 h-4 mr-2" />
                    Configure Settings
                  </Button>
                </CardContent>
              </Card>
            </div>
          </>
        )}

        {/* Lead Management */}
        {activeTab === 'lead-management' && (
          <LeadManagement />
        )}

        {/* Lead Automation */}
        {activeTab === 'lead-automation' && (
          <LeadAutomation />
        )}

        {/* Inbox */}
        {activeTab === 'inbox' && (
          <InboxSection />
        )}

        {/* Website Setting */}
        {activeTab === 'website-setting' && (
          <WebsiteSettingsSection />
        )}

        {/* Landing Page */}
        {activeTab === 'landing-page' && (
          <LandingPageSection />
        )}

        {/* Media Plugins */}
        {activeTab === 'media-plugins' && (
          <MediaPluginsSection />
        )}

        {/* Domain & Email */}
        {activeTab === 'domain-email' && (
          <DomainEmailSection />
        )}

        {/* Payment Gateway */}
        {activeTab === 'payment-gateway' && (
          <PaymentGatewaySection />
        )}

        {/* Settings */}
        {activeTab === 'settings' && (
          <SettingsSection />
        )}

        {/* Shop */}
        {activeTab === 'shop' && (
          <ShopSection />
        )}
      </div>
    </div>
  );
}

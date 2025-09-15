import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Input } from './ui/input';
import { Label } from './ui/label'; 
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Progress } from './ui/progress';
import { Separator } from './ui/separator';
import { 
  LogOut, 
  User, 
  Building2, 
  Mail, 
  Phone, 
  Calendar,
  TrendingUp,
  Users,
  Target,
  DollarSign,
  BarChart3,
  PieChart,
  Activity,
  Settings,
  Edit,
  Camera,
  Crown,
  Rocket,
  Shield,
  Star,
  Zap,
  Globe,
  CheckCircle,
  ArrowUp,
  ArrowDown,
  Clock,
  MessageSquare,
  FileText,
  Plus
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { authApi } from '../services/api';
import { DashboardStats, User as UserType } from '../types';
import { toast } from 'sonner@2.0.3';
import { ImageWithFallback } from './figma/ImageWithFallback';

// Business categories for the select dropdown
const businessCategories = [
  'Technology', 'Healthcare', 'Finance', 'Retail', 'Education',
  'Manufacturing', 'Real Estate', 'Food & Beverage', 'Transportation',
  'Consulting', 'Marketing', 'Other'
];

export const CrmDashboard: React.FC = () => {
  const { user, logout, token } = useAuth();
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState<UserType | null>(user);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    phoneNumber: user?.phoneNumber || '',
    businessCategory: user?.businessCategory || ''
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch dashboard stats and current user profile
        const [dashboardStats, userProfile] = await Promise.all([
          authApi.getDashboardStats(token),
          authApi.getCurrentUser(token)
        ]);
        
        setStats(dashboardStats);
        if (userProfile) {
          setCurrentUser(userProfile);
          setProfileData({
            name: userProfile.name,
            phoneNumber: userProfile.phoneNumber,
            businessCategory: userProfile.businessCategory
          });
        }
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error);
        toast.error('Failed to load dashboard data');
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [token]);

  const handleProfileUpdate = async () => {
    try {
      const updatedUser = await authApi.updateProfile(profileData, token);
      if (updatedUser) {
        setCurrentUser(updatedUser);
        toast.success('Profile updated successfully!');
        setIsEditingProfile(false);
      }
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  if (!currentUser) return null;

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Mock real-time data (would come from API)
  const realtimeData = {
    totalLeads: 245,
    activeDeals: 12,
    revenue: 45231,
    conversionRate: 24.8,
    recentActivities: [
      {
        id: 1,
        type: 'lead',
        title: 'New lead registered',
        description: 'Contact: john.doe@email.com',
        time: '2 hours ago',
        color: 'green'
      },
      {
        id: 2,
        type: 'deal',
        title: 'Deal closed successfully',
        description: 'Amount: $5,500',
        time: '5 hours ago',
        color: 'blue'
      },
      {
        id: 3,
        type: 'follow-up',
        title: 'Follow-up scheduled',
        description: 'Client: ABC Corp',
        time: '1 day ago',
        color: 'orange'
      }
    ],
    businessMetrics: {
      customerSatisfaction: 94,
      projectsCompleted: 128,
      teamProductivity: 87,
      monthlyGrowth: 12.5
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      {/* Modern Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm border-b border-gray-200/60 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                  <Rocket className="w-6 h-6 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-orange-400 rounded-full flex items-center justify-center">
                  <Crown className="w-2 h-2 text-white" />
                </div>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Business CRM
                </h1>
                <p className="text-sm text-gray-600">Welcome back, {currentUser.name}</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Badge className="bg-gradient-to-r from-green-500 to-green-600 text-white px-3 py-1">
                <div className="w-2 h-2 bg-white rounded-full mr-2 animate-pulse"></div>
                Live Dashboard
              </Badge>
              
              <div className="text-right hidden md:block">
                <p className="text-sm font-medium text-gray-900">{currentUser.name}</p>
                <p className="text-xs text-gray-600">{currentUser.businessCategory}</p>
              </div>
              
              <Avatar className="ring-2 ring-blue-500/20">
                {currentUser.profileImageUrl ? (
                  <AvatarImage src={currentUser.profileImageUrl} alt={currentUser.name} />
                ) : (
                  <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                    {getInitials(currentUser.name)}
                  </AvatarFallback>
                )}
              </Avatar>
              
              <Button 
                variant="outline" 
                onClick={logout}
                className="border-gray-300 hover:bg-gray-50"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        <Tabs defaultValue="overview" className="space-y-8">
          <TabsList className="bg-white/60 backdrop-blur-sm border border-gray-200/60 shadow-sm">
            <TabsTrigger value="overview" className="flex items-center space-x-2">
              <BarChart3 className="w-4 h-4" />
              <span>Overview</span>
            </TabsTrigger>
            <TabsTrigger value="analytics" className="flex items-center space-x-2">
              <PieChart className="w-4 h-4" />
              <span>Analytics</span>
            </TabsTrigger>
            <TabsTrigger value="profile" className="flex items-center space-x-2">
              <User className="w-4 h-4" />
              <span>Profile</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-8">
            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200/60 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-blue-700">Total Leads</CardTitle>
                  <div className="p-2 bg-blue-500 rounded-lg">
                    <Users className="h-4 w-4 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-blue-900">{realtimeData.totalLeads}</div>
                  <p className="text-xs text-blue-600 flex items-center mt-1">
                    <ArrowUp className="w-3 h-3 mr-1" />
                    +12% from last month
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-green-100 border-green-200/60 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-green-700">Active Deals</CardTitle>
                  <div className="p-2 bg-green-500 rounded-lg">
                    <Target className="h-4 w-4 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-900">{realtimeData.activeDeals}</div>
                  <p className="text-xs text-green-600 flex items-center mt-1">
                    <ArrowUp className="w-3 h-3 mr-1" />
                    +3 from last week
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200/60 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-purple-700">Revenue</CardTitle>
                  <div className="p-2 bg-purple-500 rounded-lg">
                    <DollarSign className="h-4 w-4 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-purple-900">${realtimeData.revenue.toLocaleString()}</div>
                  <p className="text-xs text-purple-600 flex items-center mt-1">
                    <ArrowUp className="w-3 h-3 mr-1" />
                    +25% from last month
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200/60 shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium text-orange-700">Conversion Rate</CardTitle>
                  <div className="p-2 bg-orange-500 rounded-lg">
                    <TrendingUp className="h-4 w-4 text-white" />
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-orange-900">{realtimeData.conversionRate}%</div>
                  <p className="text-xs text-orange-600 flex items-center mt-1">
                    <ArrowUp className="w-3 h-3 mr-1" />
                    +2.1% from last month
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Activity & Performance */}
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Recent Activity */}
              <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Activity className="w-5 h-5 text-blue-600" />
                    <span>Recent Activity</span>
                    <Badge className="bg-blue-100 text-blue-700 text-xs">Live</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {realtimeData.recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-start space-x-4 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                        <div className={`w-3 h-3 rounded-full mt-2 ${
                          activity.color === 'green' ? 'bg-green-500' :
                          activity.color === 'blue' ? 'bg-blue-500' : 'bg-orange-500'
                        }`}></div>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                          <p className="text-xs text-gray-600">{activity.description}</p>
                        </div>
                        <div className="text-xs text-gray-500 flex items-center">
                          <Clock className="w-3 h-3 mr-1" />
                          {activity.time}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Performance Metrics */}
              <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Zap className="w-5 h-5 text-purple-600" />
                    <span>Performance Metrics</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">Customer Satisfaction</span>
                      <span className="text-sm font-bold text-green-600">{realtimeData.businessMetrics.customerSatisfaction}%</span>
                    </div>
                    <Progress value={realtimeData.businessMetrics.customerSatisfaction} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">Projects Completed</span>
                      <span className="text-sm font-bold text-blue-600">{realtimeData.businessMetrics.projectsCompleted}</span>
                    </div>
                    <Progress value={75} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">Team Productivity</span>
                      <span className="text-sm font-bold text-purple-600">{realtimeData.businessMetrics.teamProductivity}%</span>
                    </div>
                    <Progress value={realtimeData.businessMetrics.teamProductivity} className="h-2" />
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-medium text-gray-700">Monthly Growth</span>
                      <span className="text-sm font-bold text-orange-600">{realtimeData.businessMetrics.monthlyGrowth}%</span>
                    </div>
                    <Progress value={realtimeData.businessMetrics.monthlyGrowth * 5} className="h-2" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-8">
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <BarChart3 className="w-5 h-5 text-blue-600" />
                    <span>Revenue Analytics</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-gray-500">
                    <div className="text-center">
                      <BarChart3 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p>Chart visualization would go here</p>
                      <p className="text-xs">Connected to real-time data</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <PieChart className="w-5 h-5 text-green-600" />
                    <span>Lead Sources</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-gray-500">
                    <div className="text-center">
                      <PieChart className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p>Pie chart visualization would go here</p>
                      <p className="text-xs">Real-time lead source breakdown</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="profile" className="space-y-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Profile Card */}
              <Card className="lg:col-span-2 shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <User className="w-5 h-5 text-blue-600" />
                      <span>Profile Information</span>
                    </div>
                    <Dialog open={isEditingProfile} onOpenChange={setIsEditingProfile}>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4 mr-2" />
                          Edit Profile
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                          <DialogTitle>Edit Profile</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="name">Full Name</Label>
                            <Input
                              id="name"
                              value={profileData.name}
                              onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                            />
                          </div>
                          <div>
                            <Label htmlFor="phone">Phone Number</Label>
                            <Input
                              id="phone"
                              value={profileData.phoneNumber}
                              onChange={(e) => setProfileData({...profileData, phoneNumber: e.target.value})}
                            />
                          </div>
                          <div>
                            <Label htmlFor="category">Business Category</Label>
                            <Select value={profileData.businessCategory} onValueChange={(value) => setProfileData({...profileData, businessCategory: value})}>
                              <SelectTrigger>
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {businessCategories.map((category) => (
                                  <SelectItem key={category} value={category}>
                                    {category}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="flex space-x-2">
                            <Button onClick={handleProfileUpdate} className="flex-1">
                              Save Changes
                            </Button>
                            <Button variant="outline" onClick={() => setIsEditingProfile(false)}>
                              Cancel
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center space-x-6">
                    <div className="relative">
                      <Avatar className="w-24 h-24 ring-4 ring-blue-500/20">
                        {currentUser.profileImageUrl ? (
                          <AvatarImage src={currentUser.profileImageUrl} alt={currentUser.name} />
                        ) : (
                          <AvatarFallback className="text-xl bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                            {getInitials(currentUser.name)}
                          </AvatarFallback>
                        )}
                      </Avatar>
                      <Button 
                        size="sm" 
                        className="absolute -bottom-2 -right-2 rounded-full w-8 h-8 p-0 bg-blue-600 hover:bg-blue-700"
                      >
                        <Camera className="w-3 h-3" />
                      </Button>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{currentUser.name}</h3>
                      <p className="text-gray-600">{currentUser.email}</p>
                      <div className="flex items-center space-x-2 mt-2">
                        <Badge className="bg-gradient-to-r from-blue-500 to-purple-600 text-white">
                          {currentUser.businessCategory}
                        </Badge>
                        {currentUser.isActive && (
                          <Badge className="bg-green-100 text-green-700">
                            <CheckCircle className="w-3 h-3 mr-1" />
                            Active
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  <Separator />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
                        <Mail className="w-5 h-5 text-blue-600" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">Email</p>
                          <p className="text-sm text-gray-600">{currentUser.email}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
                        <Phone className="w-5 h-5 text-green-600" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">Phone</p>
                          <p className="text-sm text-gray-600">{currentUser.phoneNumber}</p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
                        <Building2 className="w-5 h-5 text-purple-600" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">Business Category</p>
                          <p className="text-sm text-gray-600">{currentUser.businessCategory}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
                        <Calendar className="w-5 h-5 text-orange-600" />
                        <div>
                          <p className="text-sm font-medium text-gray-700">Member Since</p>
                          <p className="text-sm text-gray-600">{formatDate(currentUser.createdAt)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card className="shadow-lg">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Settings className="w-5 h-5 text-gray-600" />
                    <span>Quick Actions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start hover:bg-blue-50">
                    <FileText className="w-4 h-4 mr-2" />
                    Generate Report
                  </Button>
                  <Button variant="outline" className="w-full justify-start hover:bg-green-50">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Contact Support
                  </Button>
                  <Button variant="outline" className="w-full justify-start hover:bg-purple-50">
                    <Settings className="w-4 h-4 mr-2" />
                    Account Settings
                  </Button>
                  <Button variant="outline" className="w-full justify-start hover:bg-orange-50">
                    <Star className="w-4 h-4 mr-2" />
                    Upgrade Plan
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};
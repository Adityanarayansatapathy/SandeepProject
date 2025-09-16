import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Progress } from './ui/progress';
import { 
  MessageSquare, 
  Mail, 
  Phone,
  Upload,
  Globe,
  CreditCard,
  Settings,
  ShoppingBag,
  Image,
  Video,
  FileText,
  Link,
  Palette,
  Save,
  Copy,
  Check,
  X,
  Plus,
  Edit,
  Trash,
  Eye,
  Download,
  Filter
} from 'lucide-react';

// Inbox Section Component
export function InboxSection() {
  const [conversations, setConversations] = useState([
    {
      id: 1,
      name: 'Rahul Sharma',
      type: 'WhatsApp',
      lastMessage: 'Hi, I\'m interested in your services',
      time: '10:30 AM',
      unread: 2,
      status: 'online'
    },
    {
      id: 2,
      name: 'Priya Singh',
      type: 'Email',
      lastMessage: 'Thank you for the quick response',
      time: '09:15 AM',
      unread: 0,
      status: 'offline'
    },
    {
      id: 3,
      name: 'Amit Kumar',
      type: 'SMS',
      lastMessage: 'Can we schedule a call?',
      time: 'Yesterday',
      unread: 1,
      status: 'away'
    }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Inbox</h2>
          <p className="text-muted-foreground">Centralized communication hub</p>
        </div>
        <div className="flex space-x-2">
          <Button variant="outline">
            <Filter className="w-4 h-4 mr-2" />
            Filter
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            New Message
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Conversations List */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Conversations</CardTitle>
            <div className="relative">
              <Input placeholder="Search conversations..." className="pl-8" />
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="space-y-1">
              {conversations.map((conv) => (
                <div key={conv.id} className="p-3 hover:bg-gray-50 cursor-pointer border-b">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                          {conv.type === 'WhatsApp' && <MessageSquare className="w-5 h-5 text-green-600" />}
                          {conv.type === 'Email' && <Mail className="w-5 h-5 text-blue-600" />}
                          {conv.type === 'SMS' && <Phone className="w-5 h-5 text-purple-600" />}
                        </div>
                        <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${
                          conv.status === 'online' ? 'bg-green-500' : 
                          conv.status === 'away' ? 'bg-yellow-500' : 'bg-gray-400'
                        }`}></div>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{conv.name}</p>
                        <p className="text-xs text-muted-foreground truncate">
                          {conv.lastMessage}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">{conv.time}</p>
                      {conv.unread > 0 && (
                        <Badge variant="default" className="text-xs">
                          {conv.unread}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Chat Area */}
        <Card className="lg:col-span-2">
          <CardHeader className="border-b">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium">Rahul Sharma</p>
                  <p className="text-sm text-muted-foreground">WhatsApp • Online</p>
                </div>
              </div>
              <div className="flex space-x-2">
                <Button variant="outline" size="sm">
                  <Phone className="w-4 h-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Video className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <div className="h-96 p-4 overflow-y-auto">
              {/* Chat Messages */}
              <div className="space-y-4">
                <div className="flex">
                  <div className="bg-gray-100 rounded-lg p-3 max-w-xs">
                    <p className="text-sm">Hi, I'm interested in your services</p>
                    <p className="text-xs text-muted-foreground mt-1">10:30 AM</p>
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="bg-blue-600 text-white rounded-lg p-3 max-w-xs">
                    <p className="text-sm">Hello! Thanks for reaching out. How can I help you?</p>
                    <p className="text-xs text-blue-100 mt-1">10:32 AM</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="border-t p-4">
              <div className="flex space-x-2">
                <Input placeholder="Type your message..." className="flex-1" />
                <Button>Send</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Website Settings Section Component
export function WebsiteSettingsSection() {
  const [selectedColor, setSelectedColor] = useState('#3B82F6');
  
  const themeColors = [
    '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#6B7280', '#EC4899'
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Website Settings</h2>
        <p className="text-muted-foreground">Configure your website appearance and content</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Theme Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Theme Settings</CardTitle>
            <CardDescription>Customize your website colors and appearance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Primary Color</Label>
              <div className="flex space-x-2">
                {themeColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full border-2 ${
                      selectedColor === color ? 'border-gray-800' : 'border-gray-300'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label>Custom Color</Label>
              <Input type="color" value={selectedColor} onChange={(e) => setSelectedColor(e.target.value)} />
            </div>
            <Button className="w-full" style={{ backgroundColor: selectedColor }}>
              Apply Theme
            </Button>
          </CardContent>
        </Card>

        {/* Logo Upload */}
        <Card>
          <CardHeader>
            <CardTitle>Logo Settings</CardTitle>
            <CardDescription>Upload your brand logos</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Header Logo</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-600">Upload header logo (200x60px)</p>
                <Button variant="outline" size="sm" className="mt-2">Choose File</Button>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Favicon</Label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                <p className="text-sm text-gray-600">Upload favicon (32x32px)</p>
                <Button variant="outline" size="sm" className="mt-2">Choose File</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Content Management */}
      <Card>
        <CardHeader>
          <CardTitle>Page Content</CardTitle>
          <CardDescription>Edit your website pages</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="about" className="w-full">
            <TabsList>
              <TabsTrigger value="about">About Us</TabsTrigger>
              <TabsTrigger value="contact">Contact</TabsTrigger>
              <TabsTrigger value="privacy">Privacy Policy</TabsTrigger>
              <TabsTrigger value="terms">Terms</TabsTrigger>
            </TabsList>
            <TabsContent value="about" className="space-y-4">
              <div className="space-y-2">
                <Label>Page Title</Label>
                <Input defaultValue="About Us" />
              </div>
              <div className="space-y-2">
                <Label>Content</Label>
                <Textarea className="min-h-[200px]" placeholder="Enter your about us content..." />
              </div>
              <Button>Save Changes</Button>
            </TabsContent>
            <TabsContent value="contact" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input placeholder="+91 XXXXXXXXXX" />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input placeholder="contact@company.com" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Address</Label>
                <Textarea placeholder="Enter your business address..." />
              </div>
              <Button>Save Changes</Button>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

// Landing Page Section Component
export function LandingPageSection() {
  const [pages, setPages] = useState([
    { id: 1, name: 'Product Launch', status: 'Published', visits: 1234, conversions: 45 },
    { id: 2, name: 'Service Inquiry', status: 'Draft', visits: 0, conversions: 0 },
    { id: 3, name: 'Contact Form', status: 'Published', visits: 567, conversions: 23 }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Landing Pages</h2>
          <p className="text-muted-foreground">Create and manage landing pages</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create Page
        </Button>
      </div>

      {/* Landing Pages List */}
      <Card>
        <CardHeader>
          <CardTitle>Your Landing Pages</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {pages.map((page) => (
              <div key={page.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">{page.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {page.visits} visits • {page.conversions} conversions
                    </p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Badge variant={page.status === 'Published' ? 'default' : 'secondary'}>
                      {page.status}
                    </Badge>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Copy className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600">
                        <Trash className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Page Builder */}
      <Card>
        <CardHeader>
          <CardTitle>Page Builder</CardTitle>
          <CardDescription>Drag and drop blocks to create your landing page</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            {/* Blocks */}
            <div className="space-y-2">
              <h4 className="font-medium">Blocks</h4>
              <div className="space-y-2">
                {['Hero Section', 'Features', 'Testimonials', 'Contact Form', 'Footer'].map((block) => (
                  <div key={block} className="p-3 border rounded cursor-pointer hover:bg-gray-50">
                    <p className="text-sm">{block}</p>
                  </div>
                ))}
              </div>
            </div>
            
            {/* Canvas */}
            <div className="lg:col-span-3">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center min-h-[400px]">
                <p className="text-muted-foreground">Drop blocks here to build your page</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Media Plugins Section Component
export function MediaPluginsSection() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Media Plugins</h2>
          <p className="text-muted-foreground">Upload and manage images, videos & documents</p>
        </div>
        <Button>
          <Upload className="w-4 h-4 mr-2" />
          Upload Media
        </Button>
      </div>

      <Tabs defaultValue="images" className="w-full">
        <TabsList>
          <TabsTrigger value="images">Images</TabsTrigger>
          <TabsTrigger value="videos">Videos</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
        </TabsList>
        
        <TabsContent value="images" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Image Gallery</CardTitle>
              <CardDescription>Manage your images and graphics</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {[1,2,3,4,5,6].map((i) => (
                  <div key={i} className="relative group">
                    <div className="aspect-square bg-gray-200 rounded-lg"></div>
                    <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 rounded-lg transition-all duration-200 flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 flex space-x-2">
                        <Button size="sm" variant="secondary">
                          <Eye className="w-3 h-3" />
                        </Button>
                        <Button size="sm" variant="secondary">
                          <Download className="w-3 h-3" />
                        </Button>
                        <Button size="sm" variant="secondary">
                          <Trash className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

// Domain Email Section Component
export function DomainEmailSection() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Domain & Email Setup</h2>
        <p className="text-muted-foreground">Connect custom domain and setup email</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Domain Setup */}
        <Card>
          <CardHeader>
            <CardTitle>Domain Configuration</CardTitle>
            <CardDescription>Connect your custom domain</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Domain Name</Label>
              <Input placeholder="yourdomain.com" />
            </div>
            <div className="space-y-2">
              <Label>DNS Records</Label>
              <div className="space-y-2 p-3 bg-gray-50 rounded">
                <div className="text-sm">
                  <p className="font-medium">CNAME Record:</p>
                  <p className="font-mono text-xs">www.yourdomain.com → your-site.app</p>
                </div>
                <div className="text-sm">
                  <p className="font-medium">A Record:</p>
                  <p className="font-mono text-xs">yourdomain.com → 192.168.1.1</p>
                </div>
              </div>
            </div>
            <Button className="w-full">Verify Domain</Button>
          </CardContent>
        </Card>

        {/* Email Setup */}
        <Card>
          <CardHeader>
            <CardTitle>Email Configuration</CardTitle>
            <CardDescription>Setup custom domain email</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>SMTP Host</Label>
              <Input placeholder="smtp.yourdomain.com" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Port</Label>
                <Input placeholder="587" />
              </div>
              <div className="space-y-2">
                <Label>Security</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="TLS" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="tls">TLS</SelectItem>
                    <SelectItem value="ssl">SSL</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input placeholder="admin@yourdomain.com" />
            </div>
            <div className="space-y-2">
              <Label>Password</Label>
              <Input type="password" placeholder="Email password" />
            </div>
            <Button className="w-full">Test Connection</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

// Payment Gateway Section Component
export function PaymentGatewaySection() {
  const [gateways] = useState([
    { name: 'Razorpay', logo: '💳', status: 'Active', transactions: '₹2,34,567' },
    { name: 'Stripe', logo: '💰', status: 'Inactive', transactions: '₹0' },
    { name: 'PayPal', logo: '🏦', status: 'Inactive', transactions: '₹0' }
  ]);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Payment Gateway</h2>
        <p className="text-muted-foreground">Configure payment processing</p>
      </div>

      {/* Gateway Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {gateways.map((gateway) => (
          <Card key={gateway.name}>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">{gateway.logo}</span>
                  <div>
                    <h3 className="font-medium">{gateway.name}</h3>
                    <Badge variant={gateway.status === 'Active' ? 'default' : 'secondary'}>
                      {gateway.status}
                    </Badge>
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-2">Total Transactions</p>
              <p className="text-lg font-bold mb-4">{gateway.transactions}</p>
              <Button className="w-full" variant={gateway.status === 'Active' ? 'outline' : 'default'}>
                {gateway.status === 'Active' ? 'Configure' : 'Enable'}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Configuration */}
      <Card>
        <CardHeader>
          <CardTitle>Razorpay Configuration</CardTitle>
          <CardDescription>Setup your Razorpay account</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>API Key</Label>
            <Input placeholder="rzp_test_xxxxx" />
          </div>
          <div className="space-y-2">
            <Label>API Secret</Label>
            <Input type="password" placeholder="Your API Secret" />
          </div>
          <div className="space-y-2">
            <Label>Webhook URL</Label>
            <Input value="https://yoursite.com/webhook/razorpay" disabled />
          </div>
          <div className="flex items-center space-x-2">
            <Switch id="test-mode" defaultChecked />
            <Label htmlFor="test-mode">Test Mode</Label>
          </div>
          <Button className="w-full">Save Configuration</Button>
        </CardContent>
      </Card>
    </div>
  );
}

// Settings Section Component
export function SettingsSection() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold">Settings</h2>
        <p className="text-muted-foreground">General system settings</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Profile Settings</CardTitle>
            <CardDescription>Update your account information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Full Name</Label>
              <Input defaultValue="John Doe" />
            </div>
            <div className="space-y-2">
              <Label>Email</Label>
              <Input defaultValue="john@example.com" />
            </div>
            <div className="space-y-2">
              <Label>Phone</Label>
              <Input defaultValue="+91 9876543210" />
            </div>
            <Button className="w-full">Update Profile</Button>
          </CardContent>
        </Card>

        {/* Company Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Company Details</CardTitle>
            <CardDescription>Business information</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Company Name</Label>
              <Input defaultValue="Your Company" />
            </div>
            <div className="space-y-2">
              <Label>Industry</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select industry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="tech">Technology</SelectItem>
                  <SelectItem value="finance">Finance</SelectItem>
                  <SelectItem value="retail">Retail</SelectItem>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Currency</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="INR" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="inr">INR (₹)</SelectItem>
                  <SelectItem value="usd">USD ($)</SelectItem>
                  <SelectItem value="eur">EUR (€)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button className="w-full">Save Settings</Button>
          </CardContent>
        </Card>
      </div>

      {/* Security Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Security Settings</CardTitle>
          <CardDescription>Manage your account security</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Two-Factor Authentication</p>
              <p className="text-sm text-muted-foreground">Add an extra layer of security</p>
            </div>
            <Switch />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Email Notifications</p>
              <p className="text-sm text-muted-foreground">Receive email updates</p>
            </div>
            <Switch defaultChecked />
          </div>
          <div className="space-y-2">
            <Label>Change Password</Label>
            <div className="space-y-2">
              <Input type="password" placeholder="Current password" />
              <Input type="password" placeholder="New password" />
              <Input type="password" placeholder="Confirm password" />
            </div>
            <Button>Update Password</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// Shop Section Component
export function ShopSection() {
  const [products] = useState([
    { id: 1, name: 'Website Package', price: '₹25,000', category: 'Service', stock: 'Unlimited', status: 'Active' },
    { id: 2, name: 'CRM Setup', price: '₹15,000', category: 'Service', stock: 'Unlimited', status: 'Active' },
    { id: 3, name: 'Logo Design', price: '₹5,000', category: 'Design', stock: 'Unlimited', status: 'Draft' }
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Shop</h2>
          <p className="text-muted-foreground">E-commerce and product management</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Add Product
        </Button>
      </div>

      {/* Shop Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <ShoppingBag className="w-5 h-5 text-blue-600" />
              <div>
                <p className="text-sm text-muted-foreground">Total Products</p>
                <p className="text-xl font-bold">12</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <CreditCard className="w-5 h-5 text-green-600" />
              <div>
                <p className="text-sm text-muted-foreground">Total Sales</p>
                <p className="text-xl font-bold">₹1,25,000</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <MessageSquare className="w-5 h-5 text-purple-600" />
              <div>
                <p className="text-sm text-muted-foreground">Orders</p>
                <p className="text-xl font-bold">45</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center space-x-2">
              <Settings className="w-5 h-5 text-orange-600" />
              <div>
                <p className="text-sm text-muted-foreground">Categories</p>
                <p className="text-xl font-bold">6</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Products Table */}
      <Card>
        <CardHeader>
          <CardTitle>Products</CardTitle>
          <CardDescription>Manage your products and services</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {products.map((product) => (
              <div key={product.id} className="border rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium">{product.name}</h3>
                    <p className="text-sm text-muted-foreground">
                      {product.category} • {product.stock} • {product.price}
                    </p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Badge variant={product.status === 'Active' ? 'default' : 'secondary'}>
                      {product.status}
                    </Badge>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="sm">
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600">
                        <Trash className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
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
import { 
  Plus, 
  Zap, 
  MessageSquare, 
  Mail, 
  Clock,
  Play,
  Pause,
  Edit,
  Trash,
  Copy,
  Send,
  Settings,
  Users,
  Calendar,
  Target
} from 'lucide-react';

export function LeadAutomation() {
  const [activeTab, setActiveTab] = useState('workflows');
  const [workflows, setWorkflows] = useState([
    {
      id: 1,
      name: 'Welcome New Leads',
      type: 'WhatsApp',
      trigger: 'Lead Created',
      status: 'Active',
      sends: 145,
      opens: 132,
      clicks: 45
    },
    {
      id: 2,
      name: 'Follow up Email',
      type: 'Email',
      trigger: 'No Response 24h',
      status: 'Active',
      sends: 89,
      opens: 67,
      clicks: 23
    },
    {
      id: 3,
      name: 'Proposal Reminder',
      type: 'WhatsApp',
      trigger: 'Status: Proposal',
      status: 'Paused',
      sends: 34,
      opens: 29,
      clicks: 12
    }
  ]);

  const triggers = [
    'Lead Created',
    'Status Changed',
    'No Response 24h',
    'No Response 48h',
    'No Response 1 week',
    'Lead Value > ₹50,000',
    'Lead Source: Website',
    'Custom Date/Time'
  ];

  const templates = [
    {
      id: 1,
      name: 'Welcome Message',
      type: 'WhatsApp',
      content: 'Hi {name}! Thank you for your interest. We will get back to you shortly.',
      category: 'Welcome'
    },
    {
      id: 2,
      name: 'Follow Up',
      type: 'Email',
      content: 'Hello {name}, Just following up on your inquiry. Would you like to schedule a call?',
      category: 'Follow Up'
    },
    {
      id: 3,
      name: 'Proposal Ready',
      type: 'WhatsApp',
      content: 'Hi {name}! Your customized proposal is ready. Please check your email.',
      category: 'Proposal'
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Lead Automation</h2>
          <p className="text-muted-foreground">Setup automated workflows for WhatsApp & Email</p>
        </div>
        <Button>
          <Plus className="w-4 h-4 mr-2" />
          Create Workflow
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="workflows">Workflows</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        <TabsContent value="workflows" className="space-y-6 mt-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Zap className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Active Workflows</p>
                    <p className="text-xl font-bold">12</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Send className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Messages Sent</p>
                    <p className="text-xl font-bold">1,234</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Target className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Response Rate</p>
                    <p className="text-xl font-bold">67%</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center space-x-2">
                  <Users className="w-5 h-5 text-orange-600" />
                  <div>
                    <p className="text-sm text-muted-foreground">Leads Converted</p>
                    <p className="text-xl font-bold">89</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Workflows List */}
          <Card>
            <CardHeader>
              <CardTitle>Active Workflows</CardTitle>
              <CardDescription>Manage your automated messaging workflows</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {workflows.map((workflow) => (
                  <div key={workflow.id} className="border rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          workflow.type === 'WhatsApp' ? 'bg-green-100' : 'bg-blue-100'
                        }`}>
                          {workflow.type === 'WhatsApp' ? (
                            <MessageSquare className={`w-5 h-5 ${
                              workflow.type === 'WhatsApp' ? 'text-green-600' : 'text-blue-600'
                            }`} />
                          ) : (
                            <Mail className="w-5 h-5 text-blue-600" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-medium">{workflow.name}</h3>
                          <p className="text-sm text-muted-foreground">
                            {workflow.type} • Trigger: {workflow.trigger}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-4">
                        <Badge variant={workflow.status === 'Active' ? 'default' : 'secondary'}>
                          {workflow.status}
                        </Badge>
                        <div className="text-right text-sm">
                          <p>{workflow.sends} sent • {workflow.opens} opened</p>
                          <p className="text-muted-foreground">{workflow.clicks} clicked</p>
                        </div>
                        <div className="flex space-x-1">
                          <Button variant="ghost" size="sm">
                            {workflow.status === 'Active' ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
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

          {/* Create Workflow */}
          <Card>
            <CardHeader>
              <CardTitle>Create New Workflow</CardTitle>
              <CardDescription>Setup automated messaging for your leads</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Workflow Name</Label>
                    <Input placeholder="Enter workflow name" />
                  </div>
                  
                  <div className="space-y-2">
                    <Label>Message Type</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="whatsapp">WhatsApp</SelectItem>
                        <SelectItem value="email">Email</SelectItem>
                        <SelectItem value="sms">SMS</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Trigger</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select trigger" />
                      </SelectTrigger>
                      <SelectContent>
                        {triggers.map((trigger) => (
                          <SelectItem key={trigger} value={trigger.toLowerCase().replace(/\s+/g, '-')}>
                            {trigger}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Delay (Optional)</Label>
                    <div className="flex space-x-2">
                      <Input placeholder="5" className="w-20" />
                      <Select>
                        <SelectTrigger className="w-32">
                          <SelectValue placeholder="Unit" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="minutes">Minutes</SelectItem>
                          <SelectItem value="hours">Hours</SelectItem>
                          <SelectItem value="days">Days</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Message Content</Label>
                    <Textarea 
                      placeholder="Hi {name}! Thank you for your interest..."
                      className="min-h-[120px]"
                    />
                    <p className="text-xs text-muted-foreground">
                      Use {"{name}"}, {"{email}"}, {"{phone}"} for personalization
                    </p>
                  </div>

                  <div className="space-y-2">
                    <Label>Template (Optional)</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Choose from templates" />
                      </SelectTrigger>
                      <SelectContent>
                        {templates.map((template) => (
                          <SelectItem key={template.id} value={template.id.toString()}>
                            {template.name} ({template.type})
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Switch id="active" />
                    <Label htmlFor="active">Activate immediately</Label>
                  </div>

                  <Button className="w-full">
                    <Zap className="w-4 h-4 mr-2" />
                    Create Workflow
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="templates" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Message Templates</CardTitle>
                  <CardDescription>Pre-built templates for common scenarios</CardDescription>
                </div>
                <Button>
                  <Plus className="w-4 h-4 mr-2" />
                  New Template
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {templates.map((template) => (
                  <Card key={template.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-3">
                        <Badge variant="outline">{template.type}</Badge>
                        <Badge variant="secondary">{template.category}</Badge>
                      </div>
                      <h3 className="font-medium mb-2">{template.name}</h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                        {template.content}
                      </p>
                      <div className="flex space-x-2">
                        <Button variant="outline" size="sm" className="flex-1">
                          <Edit className="w-3 h-3 mr-1" />
                          Edit
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          <Copy className="w-3 h-3 mr-1" />
                          Copy
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-6 mt-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>WhatsApp Settings</CardTitle>
                <CardDescription>Configure WhatsApp Business API</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>Phone Number</Label>
                  <Input placeholder="+91 XXXXXXXXXX" />
                </div>
                <div className="space-y-2">
                  <Label>API Token</Label>
                  <Input type="password" placeholder="Enter API token" />
                </div>
                <div className="space-y-2">
                  <Label>Business Name</Label>
                  <Input placeholder="Your Business Name" />
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="whatsapp-active" />
                  <Label htmlFor="whatsapp-active">Enable WhatsApp automation</Label>
                </div>
                <Button className="w-full">Save WhatsApp Settings</Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Email Settings</CardTitle>
                <CardDescription>Configure SMTP for email automation</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label>SMTP Host</Label>
                  <Input placeholder="smtp.gmail.com" />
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
                        <SelectItem value="none">None</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Username/Email</Label>
                  <Input placeholder="your-email@domain.com" />
                </div>
                <div className="space-y-2">
                  <Label>Password</Label>
                  <Input type="password" placeholder="App password" />
                </div>
                <div className="flex items-center space-x-2">
                  <Switch id="email-active" />
                  <Label htmlFor="email-active">Enable email automation</Label>
                </div>
                <Button className="w-full">Save Email Settings</Button>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
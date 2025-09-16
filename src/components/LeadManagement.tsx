import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { FormBuilder } from './FormBuilder';
import { FormList } from './FormList';
import { FormPreview } from './FormPreview';
import { PipelineBoard } from './PipelineBoard';
import { 
  Plus, 
  Upload, 
  Search, 
  Filter, 
  Download,
  Edit,
  Trash,
  UserPlus,
  Phone,
  Mail,
  MessageSquare,
  Calendar,
  DollarSign,
  FileText,
  Edit3,
  Layers,
  FormInput
} from 'lucide-react';

export function LeadManagement() {
  const [activeTab, setActiveTab] = useState('pipeline');
  const [leads, setLeads] = useState([
    {
      id: 1,
      name: 'Rahul Sharma',
      email: 'rahul@example.com',
      phone: '+91 9876543210',
      source: 'Website',
      status: 'New',
      value: '₹25,000',
      assignedTo: 'Sales Team',
      createdAt: '2024-01-15',
      lastContact: '2024-01-15'
    },
    {
      id: 2,
      name: 'Priya Singh',
      email: 'priya@example.com',
      phone: '+91 9876543211',
      source: 'WhatsApp',
      status: 'Qualified',
      value: '₹45,000',
      assignedTo: 'John Doe',
      createdAt: '2024-01-14',
      lastContact: '2024-01-16'
    },
    {
      id: 3,
      name: 'Amit Kumar',
      email: 'amit@example.com',
      phone: '+91 9876543212',
      source: 'Email Campaign',
      status: 'Proposal',
      value: '₹32,000',
      assignedTo: 'Sarah Wilson',
      createdAt: '2024-01-13',
      lastContact: '2024-01-17'
    },
    {
      id: 4,
      name: 'Sneha Patel',
      email: 'sneha@example.com',
      phone: '+91 9876543213',
      source: 'Phone Call',
      status: 'Converted',
      value: '₹78,000',
      assignedTo: 'Mike Johnson',
      createdAt: '2024-01-12',
      lastContact: '2024-01-18'
    }
  ]);

  const [selectedLead, setSelectedLead] = useState(null);
  const [isAddLeadOpen, setIsAddLeadOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');

  // Form Builder States
  const [forms, setForms] = useState([
    {
      id: '1',
      title: 'Contact Us Form',
      description: 'General contact form for website visitors',
      status: 'published' as const,
      createdAt: '2024-01-15',
      updatedAt: '2024-01-18',
      submissions: 45,
      views: 320,
      conversionRate: 14.1,
      thumbnail: '',
      url: 'https://example.com/forms/contact-us'
    },
    {
      id: '2',
      title: 'Service Inquiry Form',
      description: 'Form for service-related inquiries',
      status: 'draft' as const,
      createdAt: '2024-01-16',
      updatedAt: '2024-01-17',
      submissions: 0,
      views: 0,
      conversionRate: 0,
      thumbnail: ''
    }
  ]);
  const [showFormBuilder, setShowFormBuilder] = useState(false);
  const [editingFormId, setEditingFormId] = useState<string | null>(null);
  const [showFormPreview, setShowFormPreview] = useState(false);
  const [previewFormData, setPreviewFormData] = useState<any>(null);

  const leadSources = ['Website', 'WhatsApp', 'Email Campaign', 'Phone Call', 'Social Media', 'Referral'];
  const leadStatuses = ['New', 'Contacted', 'Qualified', 'Proposal', 'Negotiation', 'Won', 'Lost'];
  const employees = ['Sales Team', 'John Doe', 'Sarah Wilson', 'Mike Johnson', 'Emily Brown'];

  // Form Builder Functions
  const handleFormSave = (formData: any) => {
    if (editingFormId) {
      setForms(forms.map(form => 
        form.id === editingFormId 
          ? { ...form, ...formData, updatedAt: new Date().toISOString() }
          : form
      ));
    } else {
      const newForm = {
        id: Date.now().toString(),
        title: formData.settings.title,
        description: formData.settings.description,
        status: formData.status,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        submissions: 0,
        views: 0,
        conversionRate: 0,
        thumbnail: '',
        url: formData.status === 'published' ? `https://example.com/forms/${Date.now()}` : undefined
      };
      setForms([...forms, newForm]);
    }
    setShowFormBuilder(false);
    setEditingFormId(null);
  };

  const handleFormPreview = (formData: any) => {
    setPreviewFormData(formData);
    setShowFormPreview(true);
  };

  const handleFormEdit = (formId: string) => {
    setEditingFormId(formId);
    setShowFormBuilder(true);
  };

  const handleFormDelete = (formId: string) => {
    if (confirm('Are you sure you want to delete this form?')) {
      setForms(forms.filter(form => form.id !== formId));
    }
  };

  const handleFormDuplicate = (formId: string) => {
    const form = forms.find(f => f.id === formId);
    if (form) {
      const duplicatedForm = {
        ...form,
        id: Date.now().toString(),
        title: `${form.title} (Copy)`,
        status: 'draft' as const,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        submissions: 0,
        views: 0,
        conversionRate: 0,
        url: undefined
      };
      setForms([...forms, duplicatedForm]);
    }
  };

  const handleFormPublish = (formId: string) => {
    setForms(forms.map(form => 
      form.id === formId 
        ? { 
            ...form, 
            status: 'published', 
            url: `https://example.com/forms/${formId}`,
            updatedAt: new Date().toISOString()
          }
        : form
    ));
  };

  const filteredLeads = leads.filter(lead => {
    const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lead.phone.includes(searchTerm);
    const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    const colors = {
      'New': 'bg-blue-100 text-blue-800',
      'Contacted': 'bg-yellow-100 text-yellow-800',
      'Qualified': 'bg-green-100 text-green-800',
      'Proposal': 'bg-purple-100 text-purple-800',
      'Negotiation': 'bg-orange-100 text-orange-800',
      'Won': 'bg-emerald-100 text-emerald-800',
      'Lost': 'bg-red-100 text-red-800'
    };
    return colors[status] || 'bg-gray-100 text-gray-800';
  };

  if (showFormBuilder) {
    return (
      <div className="h-[calc(100vh-12rem)]">
        <FormBuilder
          onSave={handleFormSave}
          onPreview={handleFormPreview}
          initialData={editingFormId ? undefined : undefined} // You could load existing form data here
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Lead Management</h2>
          <p className="text-muted-foreground">Manage leads, forms, and sales pipeline</p>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="pipeline" className="flex items-center space-x-2">
            <Layers className="w-4 h-4" />
            <span>Pipeline</span>
          </TabsTrigger>
          <TabsTrigger value="forms" className="flex items-center space-x-2">
            <FormInput className="w-4 h-4" />
            <span>Form Builder</span>
          </TabsTrigger>
          <TabsTrigger value="leads" className="flex items-center space-x-2">
            <UserPlus className="w-4 h-4" />
            <span>Lead List</span>
          </TabsTrigger>
        </TabsList>

        {/* Pipeline Tab */}
        <TabsContent value="pipeline" className="space-y-6">
          <PipelineBoard />
        </TabsContent>

        {/* Form Builder Tab */}
        <TabsContent value="forms" className="space-y-6">
          <FormList
            forms={forms}
            onCreateNew={() => setShowFormBuilder(true)}
            onEdit={handleFormEdit}
            onPreview={(formId) => {
              // For preview, we'd need to load the actual form data
              // For now, we'll use mock data
              setPreviewFormData({
                fields: [
                  { id: '1', type: 'text', label: 'Name', placeholder: 'Enter your name', required: true, styling: { width: 'full', labelColor: '#1f2937', borderColor: '#d1d5db', size: 'md' } },
                  { id: '2', type: 'email', label: 'Email', placeholder: 'Enter your email', required: true, styling: { width: 'full', labelColor: '#1f2937', borderColor: '#d1d5db', size: 'md' } }
                ],
                settings: {
                  title: 'Contact Form',
                  description: 'Get in touch with us',
                  redirectUrl: '',
                  allowMultipleSubmissions: true,
                  collectEmail: true,
                  theme: 'light',
                  submitButtonText: 'Submit',
                  submitButtonColor: '#3b82f6'
                }
              });
              setShowFormPreview(true);
            }}
            onDelete={handleFormDelete}
            onDuplicate={handleFormDuplicate}
            onPublish={handleFormPublish}
          />
        </TabsContent>

        {/* Lead List Tab */}
        <TabsContent value="leads" className="space-y-6">
          {/* Lead List Header */}
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold">Lead List</h3>
              <p className="text-muted-foreground">Traditional table view of all leads</p>
            </div>
            <div className="flex space-x-2">
              <Button variant="outline">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <Upload className="w-4 h-4 mr-2" />
                    Import CSV
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Import Leads from CSV</DialogTitle>
                    <DialogDescription>
                      Upload a CSV file with lead data. Make sure columns include: Name, Email, Phone, Source, Status
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                      <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                      <p className="text-sm text-gray-600">Drag and drop your CSV file here, or click to browse</p>
                      <Button variant="outline" className="mt-2">
                        Choose File
                      </Button>
                    </div>
                    <div className="flex justify-end space-x-2">
                      <Button variant="outline">Cancel</Button>
                      <Button>Import Leads</Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              <Dialog open={isAddLeadOpen} onOpenChange={setIsAddLeadOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Lead
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Add New Lead</DialogTitle>
                    <DialogDescription>
                      Enter lead details to add them to your CRM
                    </DialogDescription>
                  </DialogHeader>
                  <AddLeadForm onClose={() => setIsAddLeadOpen(false)} />
                </DialogContent>
              </Dialog>
            </div>
          </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search leads by name, email, or phone..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                {leadStatuses.map((status) => (
                  <SelectItem key={status} value={status}>{status}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Leads Table */}
      <Card>
        <CardHeader>
          <CardTitle>Leads ({filteredLeads.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Source</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Value</TableHead>
                <TableHead>Assigned To</TableHead>
                <TableHead>Last Contact</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredLeads.map((lead) => (
                <TableRow key={lead.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{lead.name}</p>
                      <p className="text-sm text-muted-foreground">ID: {lead.id}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center text-sm">
                        <Mail className="w-3 h-3 mr-1" />
                        {lead.email}
                      </div>
                      <div className="flex items-center text-sm">
                        <Phone className="w-3 h-3 mr-1" />
                        {lead.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{lead.source}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(lead.status)}>
                      {lead.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">{lead.value}</TableCell>
                  <TableCell>{lead.assignedTo}</TableCell>
                  <TableCell>{lead.lastContact}</TableCell>
                  <TableCell>
                    <div className="flex space-x-1">
                      <Button variant="ghost" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Phone className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MessageSquare className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="sm" className="text-red-600">
                        <Trash className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
        </TabsContent>
      </Tabs>

      {/* Form Preview Dialog */}
      {previewFormData && (
        <FormPreview
          isOpen={showFormPreview}
          onClose={() => setShowFormPreview(false)}
          formData={previewFormData}
        />
      )}
    </div>
  );
}

function AddLeadForm({ onClose }) {
  return (
    <form className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Full Name *</Label>
          <Input id="name" placeholder="Enter full name" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email *</Label>
          <Input id="email" type="email" placeholder="Enter email" required />
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number *</Label>
          <Input id="phone" placeholder="+91 XXXXXXXXXX" required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="source">Lead Source</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select source" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="website">Website</SelectItem>
              <SelectItem value="whatsapp">WhatsApp</SelectItem>
              <SelectItem value="email">Email Campaign</SelectItem>
              <SelectItem value="phone">Phone Call</SelectItem>
              <SelectItem value="social">Social Media</SelectItem>
              <SelectItem value="referral">Referral</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="status">Status</Label>
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="new">New</SelectItem>
              <SelectItem value="contacted">Contacted</SelectItem>
              <SelectItem value="qualified">Qualified</SelectItem>
              <SelectItem value="proposal">Proposal</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="value">Expected Value</Label>
          <Input id="value" placeholder="₹ 0" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="assigned">Assign To</Label>
        <Select>
          <SelectTrigger>
            <SelectValue placeholder="Select employee" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="sales-team">Sales Team</SelectItem>
            <SelectItem value="john">John Doe</SelectItem>
            <SelectItem value="sarah">Sarah Wilson</SelectItem>
            <SelectItem value="mike">Mike Johnson</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="notes">Notes</Label>
        <Input id="notes" placeholder="Add any additional notes..." />
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <Button variant="outline" onClick={onClose}>Cancel</Button>
        <Button type="submit">Add Lead</Button>
      </div>
    </form>
  );
}
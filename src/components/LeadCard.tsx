import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Textarea } from './ui/textarea';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { 
  MoreVertical, 
  Phone, 
  Mail, 
  MessageSquare, 
  Calendar,
  DollarSign,
  User,
  Building,
  Clock,
  Plus,
  Send,
  Edit3,
  Trash2,
  ExternalLink
} from 'lucide-react';

interface Lead {
  id: string;
  name: string;
  email: string;
  phone: string;
  company?: string;
  value: number;
  source: string;
  assignedTo: string;
  createdAt: string;
  lastContact: string;
  notes: string[];
  tags: string[];
}

interface LeadCardProps {
  lead: Lead;
  stageColor: string;
  onUpdate: (updates: Partial<Lead>) => void;
  onDragStart: () => void;
  isDragged?: boolean;
}

export function LeadCard({ lead, stageColor, onUpdate, onDragStart, isDragged }: LeadCardProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [showAddNote, setShowAddNote] = useState(false);
  const [newNote, setNewNote] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState(lead);

  const handleDragStart = (e: React.DragEvent) => {
    onDragStart();
    e.dataTransfer.effectAllowed = 'move';
  };

  const addNote = () => {
    if (newNote.trim()) {
      const updatedNotes = [...lead.notes, `${new Date().toLocaleString()}: ${newNote.trim()}`];
      onUpdate({ notes: updatedNotes });
      setNewNote('');
      setShowAddNote(false);
    }
  };

  const saveEdit = () => {
    onUpdate(editData);
    setIsEditing(false);
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(value);
  };

  const getSourceColor = (source: string) => {
    const colors = {
      'Website': 'bg-blue-100 text-blue-800',
      'WhatsApp': 'bg-green-100 text-green-800',
      'Email Campaign': 'bg-purple-100 text-purple-800',
      'Phone Call': 'bg-orange-100 text-orange-800',
      'Social Media': 'bg-pink-100 text-pink-800',
      'Referral': 'bg-indigo-100 text-indigo-800'
    };
    return colors[source as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  const getTagColor = (tag: string) => {
    const colors = {
      'hot-lead': 'bg-red-100 text-red-800',
      'warm-lead': 'bg-yellow-100 text-yellow-800',
      'cold-lead': 'bg-gray-100 text-gray-800',
      'enterprise': 'bg-purple-100 text-purple-800',
      'startup': 'bg-green-100 text-green-800',
      'qualified': 'bg-blue-100 text-blue-800',
      'closed-won': 'bg-emerald-100 text-emerald-800',
      'annual': 'bg-indigo-100 text-indigo-800'
    };
    return colors[tag as keyof typeof colors] || 'bg-gray-100 text-gray-800';
  };

  return (
    <>
      <Card 
        className={`cursor-move hover:shadow-lg transition-all duration-200 ${
          isDragged ? 'opacity-50 transform rotate-2' : ''
        } card-interactive`}
        draggable
        onDragStart={handleDragStart}
      >
        <CardContent className="p-4">
          {/* Header */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm"
                style={{ backgroundColor: stageColor }}
              >
                {getInitials(lead.name)}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-semibold text-sm truncate">{lead.name}</h4>
                {lead.company && (
                  <p className="text-xs text-muted-foreground truncate">{lead.company}</p>
                )}
              </div>
            </div>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                  <MoreVertical className="w-3 h-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setShowDetails(true)}>
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View Details
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setIsEditing(true)}>
                  <Edit3 className="w-4 h-4 mr-2" />
                  Edit Lead
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setShowAddNote(true)}>
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Add Note
                </DropdownMenuItem>
                <DropdownMenuItem className="text-red-600">
                  <Trash2 className="w-4 h-4 mr-2" />
                  Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>

          {/* Contact Info */}
          <div className="space-y-2 mb-3">
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <Mail className="w-3 h-3" />
              <span className="truncate">{lead.email}</span>
            </div>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground">
              <Phone className="w-3 h-3" />
              <span>{lead.phone}</span>
            </div>
          </div>

          {/* Value */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-1">
              <DollarSign className="w-3 h-3 text-green-600" />
              <span className="font-semibold text-green-600 text-sm">
                {formatCurrency(lead.value)}
              </span>
            </div>
            <Badge className={getSourceColor(lead.source)} variant="secondary">
              {lead.source}
            </Badge>
          </div>

          {/* Tags */}
          {lead.tags.length > 0 && (
            <div className="flex flex-wrap gap-1 mb-3">
              {lead.tags.slice(0, 2).map((tag, index) => (
                <Badge key={index} className={getTagColor(tag)} variant="secondary">
                  {tag}
                </Badge>
              ))}
              {lead.tags.length > 2 && (
                <Badge variant="secondary">+{lead.tags.length - 2}</Badge>
              )}
            </div>
          )}

          {/* Assigned To */}
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-3">
            <div className="flex items-center space-x-1">
              <User className="w-3 h-3" />
              <span>{lead.assignedTo}</span>
            </div>
            <div className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>{new Date(lead.lastContact).toLocaleDateString()}</span>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex space-x-1">
            <Button size="sm" variant="ghost" className="flex-1 h-8 text-xs">
              <Phone className="w-3 h-3 mr-1" />
              Call
            </Button>
            <Button size="sm" variant="ghost" className="flex-1 h-8 text-xs">
              <Mail className="w-3 h-3 mr-1" />
              Email
            </Button>
            <Button size="sm" variant="ghost" className="h-8 w-8 p-0" onClick={() => setShowAddNote(true)}>
              <Plus className="w-3 h-3" />
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Lead Details Dialog */}
      <Dialog open={showDetails} onOpenChange={setShowDetails}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <div 
                className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-semibold"
                style={{ backgroundColor: stageColor }}
              >
                {getInitials(lead.name)}
              </div>
              <span>{lead.name}</span>
            </DialogTitle>
            <DialogDescription>Lead details and activity history</DialogDescription>
          </DialogHeader>

          <div className="space-y-6">
            {/* Contact Information */}
            <div>
              <h4 className="font-semibold mb-3">Contact Information</h4>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <Label>Email</Label>
                  <p className="text-muted-foreground">{lead.email}</p>
                </div>
                <div>
                  <Label>Phone</Label>
                  <p className="text-muted-foreground">{lead.phone}</p>
                </div>
                <div>
                  <Label>Company</Label>
                  <p className="text-muted-foreground">{lead.company || 'Not specified'}</p>
                </div>
                <div>
                  <Label>Value</Label>
                  <p className="text-muted-foreground font-semibold text-green-600">
                    {formatCurrency(lead.value)}
                  </p>
                </div>
                <div>
                  <Label>Source</Label>
                  <Badge className={getSourceColor(lead.source)} variant="secondary">
                    {lead.source}
                  </Badge>
                </div>
                <div>
                  <Label>Assigned To</Label>
                  <p className="text-muted-foreground">{lead.assignedTo}</p>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div>
              <h4 className="font-semibold mb-3">Tags</h4>
              <div className="flex flex-wrap gap-2">
                {lead.tags.map((tag, index) => (
                  <Badge key={index} className={getTagColor(tag)} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Notes */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-semibold">Notes & Comments</h4>
                <Button size="sm" onClick={() => setShowAddNote(true)}>
                  <Plus className="w-4 h-4 mr-1" />
                  Add Note
                </Button>
              </div>
              <div className="space-y-3 max-h-40 overflow-y-auto">
                {lead.notes.length === 0 ? (
                  <p className="text-muted-foreground text-sm">No notes added yet</p>
                ) : (
                  lead.notes.map((note, index) => (
                    <div key={index} className="bg-gray-50 rounded-lg p-3">
                      <p className="text-sm">{note}</p>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Activity Timeline */}
            <div>
              <h4 className="font-semibold mb-3">Timeline</h4>
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Created on {new Date(lead.createdAt).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>Last contact on {new Date(lead.lastContact).toLocaleDateString()}</span>
                </div>
              </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Add Note Dialog */}
      <Dialog open={showAddNote} onOpenChange={setShowAddNote}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Note</DialogTitle>
            <DialogDescription>Add a note or comment for {lead.name}</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <Textarea
              placeholder="Enter your note here..."
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              rows={4}
            />
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowAddNote(false)}>
                Cancel
              </Button>
              <Button onClick={addNote} disabled={!newNote.trim()}>
                <Send className="w-4 h-4 mr-1" />
                Add Note
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Edit Lead Dialog */}
      <Dialog open={isEditing} onOpenChange={setIsEditing}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Lead</DialogTitle>
            <DialogDescription>Update lead information</DialogDescription>
          </DialogHeader>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Name</Label>
                <Input
                  value={editData.name}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                />
              </div>
              <div>
                <Label>Company</Label>
                <Input
                  value={editData.company || ''}
                  onChange={(e) => setEditData({ ...editData, company: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Email</Label>
                <Input
                  type="email"
                  value={editData.email}
                  onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                />
              </div>
              <div>
                <Label>Phone</Label>
                <Input
                  value={editData.phone}
                  onChange={(e) => setEditData({ ...editData, phone: e.target.value })}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Value</Label>
                <Input
                  type="number"
                  value={editData.value}
                  onChange={(e) => setEditData({ ...editData, value: Number(e.target.value) })}
                />
              </div>
              <div>
                <Label>Assigned To</Label>
                <select
                  value={editData.assignedTo}
                  onChange={(e) => setEditData({ ...editData, assignedTo: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="John Doe">John Doe</option>
                  <option value="Sarah Wilson">Sarah Wilson</option>
                  <option value="Mike Johnson">Mike Johnson</option>
                  <option value="Emily Brown">Emily Brown</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
              <Button onClick={saveEdit}>
                Save Changes
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
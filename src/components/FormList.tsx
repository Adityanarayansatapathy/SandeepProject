import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  Plus, 
  Search, 
  Filter, 
  Eye,
  Edit3,
  Copy,
  Share2,
  MoreVertical,
  Calendar,
  Users,
  TrendingUp,
  ExternalLink,
  Trash2,
  Settings
} from 'lucide-react';

interface FormData {
  id: string;
  title: string;
  description: string;
  status: 'draft' | 'published';
  createdAt: string;
  updatedAt: string;
  submissions: number;
  views: number;
  conversionRate: number;
  thumbnail: string;
  url?: string;
}

interface FormListProps {
  forms: FormData[];
  onCreateNew: () => void;
  onEdit: (formId: string) => void;
  onPreview: (formId: string) => void;
  onDelete: (formId: string) => void;
  onDuplicate: (formId: string) => void;
  onPublish: (formId: string) => void;
}

export function FormList({ 
  forms, 
  onCreateNew, 
  onEdit, 
  onPreview, 
  onDelete, 
  onDuplicate, 
  onPublish 
}: FormListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'draft'>('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const filteredForms = forms.filter(form => {
    const matchesSearch = form.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         form.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || form.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const copyFormUrl = (form: FormData) => {
    if (form.url) {
      navigator.clipboard.writeText(form.url);
      // You could add a toast notification here
    }
  };

  const getStatusColor = (status: string) => {
    return status === 'published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Form Builder</h2>
          <p className="text-muted-foreground">Create and manage your lead generation forms</p>
        </div>
        <Button onClick={onCreateNew} className="btn-gradient">
          <Plus className="w-4 h-4 mr-2" />
          Create New Form
        </Button>
      </div>

      {/* Filters and Search */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search forms by title or description..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Filter className="w-4 h-4 mr-2" />
                    {statusFilter === 'all' ? 'All Forms' : statusFilter === 'published' ? 'Published' : 'Drafts'}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuItem onClick={() => setStatusFilter('all')}>
                    All Forms
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setStatusFilter('published')}>
                    Published
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setStatusFilter('draft')}>
                    Drafts
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>

            <div className="flex items-center space-x-2">
              <Button
                variant={viewMode === 'grid' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('grid')}
              >
                Grid
              </Button>
              <Button
                variant={viewMode === 'list' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setViewMode('list')}
              >
                List
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Forms Grid/List */}
      {filteredForms.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Plus className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold mb-2">No forms found</h3>
            <p className="text-muted-foreground mb-4">
              {searchTerm || statusFilter !== 'all' 
                ? 'Try adjusting your search or filter criteria' 
                : 'Create your first form to start collecting leads'}
            </p>
            <Button onClick={onCreateNew} className="btn-gradient">
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Form
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className={viewMode === 'grid' 
          ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' 
          : 'space-y-4'
        }>
          {filteredForms.map((form) => (
            <Card key={form.id} className={`card-hover group overflow-hidden ${
              viewMode === 'list' ? 'flex items-center' : ''
            }`}>
              {viewMode === 'grid' ? (
                <>
                  {/* Form Thumbnail */}
                  <div className="aspect-video bg-gradient-to-br from-blue-50 to-purple-50 relative overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-4/5 h-4/5 bg-white rounded-lg shadow-lg p-4 flex flex-col">
                        <div className="h-3 bg-gray-200 rounded mb-2"></div>
                        <div className="h-2 bg-gray-100 rounded mb-3"></div>
                        <div className="space-y-2 flex-1">
                          <div className="h-2 bg-gray-100 rounded"></div>
                          <div className="h-2 bg-gray-100 rounded w-3/4"></div>
                          <div className="h-2 bg-gray-100 rounded w-1/2"></div>
                        </div>
                        <div className="h-3 bg-blue-200 rounded"></div>
                      </div>
                    </div>
                    
                    {/* Quick Actions Overlay */}
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
                      <Button size="sm" variant="secondary" onClick={() => onPreview(form.id)}>
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button size="sm" variant="secondary" onClick={() => onEdit(form.id)}>
                        <Edit3 className="w-4 h-4" />
                      </Button>
                      {form.status === 'published' && form.url && (
                        <Button size="sm" variant="secondary" onClick={() => copyFormUrl(form)}>
                          <Copy className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>

                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold truncate">{form.title}</h3>
                        <p className="text-sm text-muted-foreground line-clamp-2">{form.description}</p>
                      </div>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <MoreVertical className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => onEdit(form.id)}>
                            <Edit3 className="w-4 h-4 mr-2" />
                            Edit
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => onPreview(form.id)}>
                            <Eye className="w-4 h-4 mr-2" />
                            Preview
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => onDuplicate(form.id)}>
                            <Copy className="w-4 h-4 mr-2" />
                            Duplicate
                          </DropdownMenuItem>
                          {form.status === 'draft' && (
                            <DropdownMenuItem onClick={() => onPublish(form.id)}>
                              <Share2 className="w-4 h-4 mr-2" />
                              Publish
                            </DropdownMenuItem>
                          )}
                          {form.status === 'published' && form.url && (
                            <DropdownMenuItem onClick={() => copyFormUrl(form)}>
                              <ExternalLink className="w-4 h-4 mr-2" />
                              Copy URL
                            </DropdownMenuItem>
                          )}
                          <DropdownMenuItem 
                            onClick={() => onDelete(form.id)}
                            className="text-red-600"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            Delete
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>

                    <div className="flex items-center justify-between text-sm text-muted-foreground mb-3">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{new Date(form.updatedAt).toLocaleDateString()}</span>
                      </div>
                      <Badge className={getStatusColor(form.status)}>
                        {form.status}
                      </Badge>
                    </div>

                    {form.status === 'published' && (
                      <div className="grid grid-cols-3 gap-2 text-center text-sm">
                        <div>
                          <div className="font-semibold text-blue-600">{form.views}</div>
                          <div className="text-xs text-muted-foreground">Views</div>
                        </div>
                        <div>
                          <div className="font-semibold text-green-600">{form.submissions}</div>
                          <div className="text-xs text-muted-foreground">Submissions</div>
                        </div>
                        <div>
                          <div className="font-semibold text-purple-600">{form.conversionRate}%</div>
                          <div className="text-xs text-muted-foreground">Conversion</div>
                        </div>
                      </div>
                    )}

                    <div className="flex space-x-2 mt-3">
                      <Button size="sm" variant="outline" onClick={() => onEdit(form.id)} className="flex-1">
                        Edit
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => onPreview(form.id)}>
                        <Eye className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </>
              ) : (
                /* List View */
                <div className="flex items-center p-4 w-full">
                  {/* Form Mini Thumbnail */}
                  <div className="w-16 h-12 bg-gradient-to-br from-blue-50 to-purple-50 rounded flex-shrink-0 mr-4">
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="w-3/4 h-3/4 bg-white rounded shadow-sm"></div>
                    </div>
                  </div>

                  {/* Form Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-2 mb-1">
                      <h3 className="font-semibold truncate">{form.title}</h3>
                      <Badge className={getStatusColor(form.status)} size="sm">
                        {form.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{form.description}</p>
                    <div className="flex items-center space-x-4 text-xs text-muted-foreground mt-1">
                      <span>Updated {new Date(form.updatedAt).toLocaleDateString()}</span>
                      {form.status === 'published' && (
                        <>
                          <span>{form.views} views</span>
                          <span>{form.submissions} submissions</span>
                          <span>{form.conversionRate}% conversion</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-2 ml-4">
                    <Button size="sm" variant="ghost" onClick={() => onPreview(form.id)}>
                      <Eye className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => onEdit(form.id)}>
                      <Edit3 className="w-4 h-4" />
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onDuplicate(form.id)}>
                          <Copy className="w-4 h-4 mr-2" />
                          Duplicate
                        </DropdownMenuItem>
                        {form.status === 'draft' && (
                          <DropdownMenuItem onClick={() => onPublish(form.id)}>
                            <Share2 className="w-4 h-4 mr-2" />
                            Publish
                          </DropdownMenuItem>
                        )}
                        {form.status === 'published' && form.url && (
                          <DropdownMenuItem onClick={() => copyFormUrl(form)}>
                            <ExternalLink className="w-4 h-4 mr-2" />
                            Copy URL
                          </DropdownMenuItem>
                        )}
                        <DropdownMenuItem 
                          onClick={() => onDelete(form.id)}
                          className="text-red-600"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              )}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
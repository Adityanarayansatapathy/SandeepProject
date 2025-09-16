import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Switch } from './ui/switch';
import { Separator } from './ui/separator';
import { 
  Type, 
  Mail, 
  Phone, 
  Calendar, 
  CheckSquare, 
  ChevronDown, 
  FileText, 
  Upload, 
  Plus, 
  Settings, 
  Eye,
  Save,
  Trash2,
  Move,
  Edit3,
  Palette,
  Link,
  Copy
} from 'lucide-react';

interface FormField {
  id: string;
  type: 'text' | 'email' | 'phone' | 'number' | 'textarea' | 'select' | 'checkbox' | 'date' | 'file';
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[];
  validation?: {
    minLength?: number;
    maxLength?: number;
    pattern?: string;
  };
  styling?: {
    width: 'full' | 'half' | 'third';
    labelColor: string;
    borderColor: string;
    size: 'sm' | 'md' | 'lg';
  };
}

interface FormSettings {
  title: string;
  description: string;
  redirectUrl: string;
  allowMultipleSubmissions: boolean;
  collectEmail: boolean;
  theme: 'light' | 'dark' | 'gradient';
  submitButtonText: string;
  submitButtonColor: string;
}

interface FormBuilderProps {
  onSave: (formData: { fields: FormField[]; settings: FormSettings; status: 'draft' | 'published' }) => void;
  onPreview: (formData: { fields: FormField[]; settings: FormSettings }) => void;
  initialData?: { fields: FormField[]; settings: FormSettings };
}

export function FormBuilder({ onSave, onPreview, initialData }: FormBuilderProps) {
  const [fields, setFields] = useState<FormField[]>(initialData?.fields || [
    { id: '1', type: 'text', label: 'Name', placeholder: 'Enter your full name', required: true, styling: { width: 'half', labelColor: '#1f2937', borderColor: '#d1d5db', size: 'md' } },
    { id: '2', type: 'email', label: 'Email ID', placeholder: 'Enter your email address', required: true, styling: { width: 'half', labelColor: '#1f2937', borderColor: '#d1d5db', size: 'md' } },
    { id: '3', type: 'phone', label: 'Phone Number', placeholder: '+91 XXXXXXXXXX', required: true, styling: { width: 'full', labelColor: '#1f2937', borderColor: '#d1d5db', size: 'md' } }
  ]);

  const [settings, setSettings] = useState<FormSettings>(initialData?.settings || {
    title: 'Contact Form',
    description: 'Fill out this form to get in touch with us',
    redirectUrl: '',
    allowMultipleSubmissions: true,
    collectEmail: true,
    theme: 'light',
    submitButtonText: 'Submit',
    submitButtonColor: '#3b82f6'
  });

  const [selectedField, setSelectedField] = useState<string | null>(null);
  const [draggedField, setDraggedField] = useState<string | null>(null);
  const [showSettings, setShowSettings] = useState(false);

  const fieldTypes = [
    { type: 'text', label: 'Text Input', icon: Type },
    { type: 'email', label: 'Email', icon: Mail },
    { type: 'phone', label: 'Phone', icon: Phone },
    { type: 'number', label: 'Number', icon: Type },
    { type: 'textarea', label: 'Long Text', icon: FileText },
    { type: 'select', label: 'Dropdown', icon: ChevronDown },
    { type: 'checkbox', label: 'Checkbox', icon: CheckSquare },
    { type: 'date', label: 'Date', icon: Calendar },
    { type: 'file', label: 'File Upload', icon: Upload }
  ];

  const addField = (type: FormField['type']) => {
    const newField: FormField = {
      id: Date.now().toString(),
      type,
      label: `New ${type} field`,
      placeholder: `Enter ${type}`,
      required: false,
      styling: {
        width: 'full',
        labelColor: '#1f2937',
        borderColor: '#d1d5db',
        size: 'md'
      }
    };

    if (type === 'select') {
      newField.options = ['Option 1', 'Option 2', 'Option 3'];
    }

    setFields([...fields, newField]);
    setSelectedField(newField.id);
  };

  const updateField = (id: string, updates: Partial<FormField>) => {
    setFields(fields.map(field => 
      field.id === id ? { ...field, ...updates } : field
    ));
  };

  const deleteField = (id: string) => {
    setFields(fields.filter(field => field.id !== id));
    if (selectedField === id) {
      setSelectedField(null);
    }
  };

  const moveField = (fromIndex: number, toIndex: number) => {
    const newFields = [...fields];
    const [movedField] = newFields.splice(fromIndex, 1);
    newFields.splice(toIndex, 0, movedField);
    setFields(newFields);
  };

  const handleDragStart = (e: React.DragEvent, fieldId: string) => {
    setDraggedField(fieldId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, targetFieldId: string) => {
    e.preventDefault();
    if (!draggedField || draggedField === targetFieldId) return;

    const fromIndex = fields.findIndex(f => f.id === draggedField);
    const toIndex = fields.findIndex(f => f.id === targetFieldId);
    
    moveField(fromIndex, toIndex);
    setDraggedField(null);
  };

  const generateFormUrl = () => {
    const formId = Date.now().toString();
    return `${window.location.origin}/forms/${formId}`;
  };

  const handleSave = (status: 'draft' | 'published') => {
    onSave({ fields, settings, status });
  };

  const handlePreview = () => {
    onPreview({ fields, settings });
  };

  const selectedFieldData = fields.find(f => f.id === selectedField);

  return (
    <div className="h-full flex">
      {/* Field Library */}
      <div className="w-64 bg-gray-50 border-r p-4 space-y-4">
        <div>
          <h3 className="font-semibold mb-3">Form Fields</h3>
          <div className="space-y-2">
            {fieldTypes.map((fieldType) => {
              const Icon = fieldType.icon;
              return (
                <Button
                  key={fieldType.type}
                  variant="outline"
                  size="sm"
                  className="w-full justify-start"
                  onClick={() => addField(fieldType.type as FormField['type'])}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {fieldType.label}
                </Button>
              );
            })}
          </div>
        </div>

        <Separator />

        <div>
          <h3 className="font-semibold mb-3">Actions</h3>
          <div className="space-y-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full justify-start"
              onClick={handlePreview}
            >
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full justify-start"
              onClick={() => setShowSettings(true)}
            >
              <Settings className="w-4 h-4 mr-2" />
              Form Settings
            </Button>
          </div>
        </div>
      </div>

      {/* Form Builder */}
      <div className="flex-1 flex">
        {/* Form Canvas */}
        <div className="flex-1 p-6 overflow-auto">
          <Card className="max-w-2xl mx-auto">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">{settings.title}</CardTitle>
              {settings.description && (
                <CardDescription className="text-base">{settings.description}</CardDescription>
              )}
            </CardHeader>
            <CardContent className="space-y-6">
              {fields.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <Plus className="w-8 h-8 mx-auto mb-2" />
                  <p>Add fields from the sidebar to start building your form</p>
                </div>
              ) : (
                fields.map((field, index) => (
                  <div
                    key={field.id}
                    className={`group relative border-2 border-dashed border-transparent hover:border-blue-300 rounded-lg p-4 transition-all ${
                      selectedField === field.id ? 'border-blue-500 bg-blue-50' : ''
                    }`}
                    draggable
                    onDragStart={(e) => handleDragStart(e, field.id)}
                    onDragOver={handleDragOver}
                    onDrop={(e) => handleDrop(e, field.id)}
                    onClick={() => setSelectedField(field.id)}
                  >
                    {/* Field Controls */}
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1">
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-6 w-6 p-0"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedField(field.id);
                        }}
                      >
                        <Edit3 className="w-3 h-3" />
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        className="h-6 w-6 p-0"
                        onClick={(e) => {
                          e.stopPropagation();
                          deleteField(field.id);
                        }}
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                      <div className="cursor-move p-1">
                        <Move className="w-3 h-3" />
                      </div>
                    </div>

                    {/* Form Field Preview */}
                    <div className={`${field.styling?.width === 'half' ? 'w-1/2' : field.styling?.width === 'third' ? 'w-1/3' : 'w-full'}`}>
                      <Label 
                        className="block mb-2" 
                        style={{ color: field.styling?.labelColor }}
                      >
                        {field.label}
                        {field.required && <span className="text-red-500 ml-1">*</span>}
                      </Label>
                      
                      {field.type === 'textarea' ? (
                        <Textarea 
                          placeholder={field.placeholder}
                          className={`${field.styling?.size === 'sm' ? 'h-20' : field.styling?.size === 'lg' ? 'h-32' : 'h-24'}`}
                          style={{ borderColor: field.styling?.borderColor }}
                        />
                      ) : field.type === 'select' ? (
                        <Select>
                          <SelectTrigger style={{ borderColor: field.styling?.borderColor }}>
                            <SelectValue placeholder={field.placeholder} />
                          </SelectTrigger>
                          <SelectContent>
                            {field.options?.map((option, idx) => (
                              <SelectItem key={idx} value={option.toLowerCase()}>{option}</SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      ) : field.type === 'checkbox' ? (
                        <div className="flex items-center space-x-2">
                          <input type="checkbox" className="rounded" />
                          <span>{field.placeholder}</span>
                        </div>
                      ) : field.type === 'file' ? (
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center">
                          <Upload className="w-6 h-6 mx-auto mb-2 text-gray-400" />
                          <p className="text-sm text-gray-600">{field.placeholder}</p>
                        </div>
                      ) : (
                        <Input 
                          type={field.type}
                          placeholder={field.placeholder}
                          className={`${field.styling?.size === 'sm' ? 'h-8' : field.styling?.size === 'lg' ? 'h-12' : 'h-10'}`}
                          style={{ borderColor: field.styling?.borderColor }}
                        />
                      )}
                    </div>
                  </div>
                ))
              )}

              {/* Submit Button */}
              <div className="flex justify-center pt-4">
                <Button 
                  style={{ backgroundColor: settings.submitButtonColor }}
                  className="px-8"
                >
                  {settings.submitButtonText}
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Properties Panel */}
        {selectedField && selectedFieldData && (
          <div className="w-80 bg-gray-50 border-l p-4 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Field Properties</h3>
              <Button 
                size="sm" 
                variant="ghost"
                onClick={() => setSelectedField(null)}
              >
                ×
              </Button>
            </div>

            <div className="space-y-4">
              <div>
                <Label>Field Label</Label>
                <Input 
                  value={selectedFieldData.label}
                  onChange={(e) => updateField(selectedField, { label: e.target.value })}
                />
              </div>

              <div>
                <Label>Placeholder</Label>
                <Input 
                  value={selectedFieldData.placeholder || ''}
                  onChange={(e) => updateField(selectedField, { placeholder: e.target.value })}
                />
              </div>

              <div className="flex items-center space-x-2">
                <Switch 
                  checked={selectedFieldData.required}
                  onCheckedChange={(checked) => updateField(selectedField, { required: checked })}
                />
                <Label>Required field</Label>
              </div>

              {selectedFieldData.type === 'select' && (
                <div>
                  <Label>Options (one per line)</Label>
                  <Textarea 
                    value={selectedFieldData.options?.join('\n') || ''}
                    onChange={(e) => updateField(selectedField, { 
                      options: e.target.value.split('\n').filter(opt => opt.trim()) 
                    })}
                  />
                </div>
              )}

              <Separator />

              <div>
                <h4 className="font-medium mb-2">Styling</h4>
                
                <div className="space-y-3">
                  <div>
                    <Label>Width</Label>
                    <Select 
                      value={selectedFieldData.styling?.width}
                      onValueChange={(value) => updateField(selectedField, { 
                        styling: { ...selectedFieldData.styling, width: value as 'full' | 'half' | 'third' }
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="full">Full Width</SelectItem>
                        <SelectItem value="half">Half Width</SelectItem>
                        <SelectItem value="third">Third Width</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Size</Label>
                    <Select 
                      value={selectedFieldData.styling?.size}
                      onValueChange={(value) => updateField(selectedField, { 
                        styling: { ...selectedFieldData.styling, size: value as 'sm' | 'md' | 'lg' }
                      })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sm">Small</SelectItem>
                        <SelectItem value="md">Medium</SelectItem>
                        <SelectItem value="lg">Large</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <Label>Label Color</Label>
                    <Input 
                      type="color"
                      value={selectedFieldData.styling?.labelColor}
                      onChange={(e) => updateField(selectedField, { 
                        styling: { ...selectedFieldData.styling, labelColor: e.target.value }
                      })}
                    />
                  </div>

                  <div>
                    <Label>Border Color</Label>
                    <Input 
                      type="color"
                      value={selectedFieldData.styling?.borderColor}
                      onChange={(e) => updateField(selectedField, { 
                        styling: { ...selectedFieldData.styling, borderColor: e.target.value }
                      })}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Form Settings Dialog */}
      <Dialog open={showSettings} onOpenChange={setShowSettings}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Form Settings</DialogTitle>
            <DialogDescription>
              Configure your form behavior and appearance
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-6">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Form Title</Label>
                <Input 
                  value={settings.title}
                  onChange={(e) => setSettings({ ...settings, title: e.target.value })}
                />
              </div>
              <div>
                <Label>Submit Button Text</Label>
                <Input 
                  value={settings.submitButtonText}
                  onChange={(e) => setSettings({ ...settings, submitButtonText: e.target.value })}
                />
              </div>
            </div>

            <div>
              <Label>Form Description</Label>
              <Textarea 
                value={settings.description}
                onChange={(e) => setSettings({ ...settings, description: e.target.value })}
              />
            </div>

            <div>
              <Label>Redirect URL (after submission)</Label>
              <Input 
                placeholder="https://example.com/thank-you"
                value={settings.redirectUrl}
                onChange={(e) => setSettings({ ...settings, redirectUrl: e.target.value })}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label>Button Color</Label>
                <Input 
                  type="color"
                  value={settings.submitButtonColor}
                  onChange={(e) => setSettings({ ...settings, submitButtonColor: e.target.value })}
                />
              </div>
              <div>
                <Label>Theme</Label>
                <Select 
                  value={settings.theme}
                  onValueChange={(value) => setSettings({ ...settings, theme: value as 'light' | 'dark' | 'gradient' })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="light">Light</SelectItem>
                    <SelectItem value="dark">Dark</SelectItem>
                    <SelectItem value="gradient">Gradient</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Switch 
                  checked={settings.allowMultipleSubmissions}
                  onCheckedChange={(checked) => setSettings({ ...settings, allowMultipleSubmissions: checked })}
                />
                <Label>Allow multiple submissions</Label>
              </div>
              
              <div className="flex items-center space-x-2">
                <Switch 
                  checked={settings.collectEmail}
                  onCheckedChange={(checked) => setSettings({ ...settings, collectEmail: checked })}
                />
                <Label>Collect email notifications</Label>
              </div>
            </div>

            <div className="flex justify-end space-x-2">
              <Button variant="outline" onClick={() => setShowSettings(false)}>
                Close
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Action Bar */}
      <div className="fixed bottom-6 right-6 flex space-x-2">
        <Button 
          variant="outline"
          onClick={() => handleSave('draft')}
          className="shadow-lg"
        >
          <Save className="w-4 h-4 mr-2" />
          Save Draft
        </Button>
        <Button 
          onClick={() => handleSave('published')}
          className="shadow-lg btn-gradient"
        >
          <Link className="w-4 h-4 mr-2" />
          Publish Form
        </Button>
      </div>
    </div>
  );
}
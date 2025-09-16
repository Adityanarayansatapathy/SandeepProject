import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { 
  X, 
  Smartphone, 
  Tablet, 
  Monitor, 
  Eye,
  Share2,
  Copy,
  ExternalLink,
  Download,
  QrCode
} from 'lucide-react';

interface FormField {
  id: string;
  type: 'text' | 'email' | 'phone' | 'number' | 'textarea' | 'select' | 'checkbox' | 'date' | 'file';
  label: string;
  placeholder?: string;
  required: boolean;
  options?: string[];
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

interface FormPreviewProps {
  isOpen: boolean;
  onClose: () => void;
  formData: {
    fields: FormField[];
    settings: FormSettings;
  };
  onPublish?: () => void;
  formUrl?: string;
}

export function FormPreview({ isOpen, onClose, formData, onPublish, formUrl }: FormPreviewProps) {
  const [device, setDevice] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [submissionData, setSubmissionData] = useState<Record<string, any>>({});
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);

  const handleInputChange = (fieldId: string, value: any) => {
    setSubmissionData(prev => ({
      ...prev,
      [fieldId]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate required fields
    const requiredFields = formData.fields.filter(field => field.required);
    const missingFields = requiredFields.filter(field => !submissionData[field.id]);
    
    if (missingFields.length > 0) {
      alert(`Please fill in required fields: ${missingFields.map(f => f.label).join(', ')}`);
      return;
    }

    // Show success message
    setShowSuccessMessage(true);
    setTimeout(() => {
      setShowSuccessMessage(false);
      setSubmissionData({});
    }, 3000);
  };

  const copyFormUrl = () => {
    if (formUrl) {
      navigator.clipboard.writeText(formUrl);
      // Could add toast notification here
    }
  };

  const generateQRCode = () => {
    // This would generate a QR code for the form URL
    // For now, we'll just simulate it
    alert('QR Code generation feature would be implemented here');
  };

  const getDeviceClass = () => {
    switch (device) {
      case 'mobile':
        return 'w-80 h-[640px]';
      case 'tablet':
        return 'w-[768px] h-[600px]';
      default:
        return 'w-full max-w-4xl h-[700px]';
    }
  };

  const getThemeClasses = () => {
    switch (formData.settings.theme) {
      case 'dark':
        return 'bg-gray-900 text-white';
      case 'gradient':
        return 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50';
      default:
        return 'bg-white';
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-7xl h-[90vh] flex flex-col">
        <DialogHeader className="flex-shrink-0">
          <div className="flex items-center justify-between">
            <div>
              <DialogTitle>Form Preview</DialogTitle>
              <DialogDescription>
                Preview how your form will look to users
              </DialogDescription>
            </div>
            <div className="flex items-center space-x-2">
              {/* Device Toggle */}
              <div className="flex items-center space-x-1 bg-gray-100 rounded-lg p-1">
                <Button
                  size="sm"
                  variant={device === 'desktop' ? 'default' : 'ghost'}
                  onClick={() => setDevice('desktop')}
                  className="px-2"
                >
                  <Monitor className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant={device === 'tablet' ? 'default' : 'ghost'}
                  onClick={() => setDevice('tablet')}
                  className="px-2"
                >
                  <Tablet className="w-4 h-4" />
                </Button>
                <Button
                  size="sm"
                  variant={device === 'mobile' ? 'default' : 'ghost'}
                  onClick={() => setDevice('mobile')}
                  className="px-2"
                >
                  <Smartphone className="w-4 h-4" />
                </Button>
              </div>

              {/* Action Buttons */}
              {formUrl && (
                <div className="flex items-center space-x-2">
                  <Button size="sm" variant="outline" onClick={copyFormUrl}>
                    <Copy className="w-4 h-4 mr-1" />
                    Copy URL
                  </Button>
                  <Button size="sm" variant="outline" onClick={generateQRCode}>
                    <QrCode className="w-4 h-4 mr-1" />
                    QR Code
                  </Button>
                  <Button size="sm" variant="outline" onClick={() => window.open(formUrl, '_blank')}>
                    <ExternalLink className="w-4 h-4 mr-1" />
                    Open
                  </Button>
                </div>
              )}

              {onPublish && !formUrl && (
                <Button size="sm" onClick={onPublish} className="btn-gradient">
                  <Share2 className="w-4 h-4 mr-1" />
                  Publish Form
                </Button>
              )}

              <Button size="sm" variant="ghost" onClick={onClose}>
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>

        {/* Preview Container */}
        <div className="flex-1 flex items-center justify-center bg-gray-100 rounded-lg p-4 overflow-auto">
          <div className={`${getDeviceClass()} transition-all duration-300 ${
            device !== 'desktop' ? 'shadow-2xl rounded-lg overflow-hidden' : ''
          }`}>
            <div className={`w-full h-full overflow-auto ${getThemeClasses()} ${
              device !== 'desktop' ? 'border' : ''
            }`}>
              {/* Success Message */}
              {showSuccessMessage && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                  <Card className="max-w-md mx-4">
                    <CardContent className="p-6 text-center">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Eye className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="font-semibold text-lg mb-2">Form Submitted!</h3>
                      <p className="text-muted-foreground">
                        This is a preview. In the live form, the submission would be processed.
                      </p>
                    </CardContent>
                  </Card>
                </div>
              )}

              {/* Form Content */}
              <div className="p-6 max-w-2xl mx-auto">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Form Header */}
                  <div className="text-center">
                    <h1 className={`text-3xl font-bold mb-4 ${
                      formData.settings.theme === 'dark' ? 'text-white' : 'text-gray-900'
                    }`}>
                      {formData.settings.title}
                    </h1>
                    {formData.settings.description && (
                      <p className={`text-lg ${
                        formData.settings.theme === 'dark' ? 'text-gray-300' : 'text-gray-600'
                      }`}>
                        {formData.settings.description}
                      </p>
                    )}
                  </div>

                  {/* Form Fields */}
                  <div className="space-y-6">
                    {formData.fields.map((field) => (
                      <div 
                        key={field.id} 
                        className={`${
                          field.styling?.width === 'half' ? 'w-1/2' : 
                          field.styling?.width === 'third' ? 'w-1/3' : 'w-full'
                        }`}
                      >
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
                            className={`${
                              field.styling?.size === 'sm' ? 'h-20' : 
                              field.styling?.size === 'lg' ? 'h-32' : 'h-24'
                            }`}
                            style={{ borderColor: field.styling?.borderColor }}
                            value={submissionData[field.id] || ''}
                            onChange={(e) => handleInputChange(field.id, e.target.value)}
                            required={field.required}
                          />
                        ) : field.type === 'select' ? (
                          <Select 
                            value={submissionData[field.id] || ''}
                            onValueChange={(value) => handleInputChange(field.id, value)}
                            required={field.required}
                          >
                            <SelectTrigger style={{ borderColor: field.styling?.borderColor }}>
                              <SelectValue placeholder={field.placeholder} />
                            </SelectTrigger>
                            <SelectContent>
                              {field.options?.map((option, idx) => (
                                <SelectItem key={idx} value={option.toLowerCase()}>
                                  {option}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        ) : field.type === 'checkbox' ? (
                          <div className="flex items-center space-x-2">
                            <input 
                              type="checkbox" 
                              className="rounded"
                              checked={submissionData[field.id] || false}
                              onChange={(e) => handleInputChange(field.id, e.target.checked)}
                              required={field.required}
                            />
                            <span>{field.placeholder}</span>
                          </div>
                        ) : field.type === 'file' ? (
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                            <input
                              type="file"
                              className="hidden"
                              id={field.id}
                              onChange={(e) => handleInputChange(field.id, e.target.files?.[0])}
                              required={field.required}
                            />
                            <label htmlFor={field.id} className="cursor-pointer">
                              <Download className="w-6 h-6 mx-auto mb-2 text-gray-400" />
                              <p className="text-sm text-gray-600">{field.placeholder}</p>
                            </label>
                          </div>
                        ) : (
                          <Input 
                            type={field.type}
                            placeholder={field.placeholder}
                            className={`${
                              field.styling?.size === 'sm' ? 'h-8' : 
                              field.styling?.size === 'lg' ? 'h-12' : 'h-10'
                            }`}
                            style={{ borderColor: field.styling?.borderColor }}
                            value={submissionData[field.id] || ''}
                            onChange={(e) => handleInputChange(field.id, e.target.value)}
                            required={field.required}
                          />
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Submit Button */}
                  <div className="flex justify-center pt-4">
                    <Button 
                      type="submit"
                      style={{ backgroundColor: formData.settings.submitButtonColor }}
                      className="px-8 text-white hover:opacity-90"
                    >
                      {formData.settings.submitButtonText}
                    </Button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Form Stats (if published) */}
        {formUrl && (
          <div className="flex-shrink-0 border-t pt-4">
            <div className="grid grid-cols-4 gap-4 text-center text-sm">
              <div>
                <div className="font-semibold text-blue-600">1,247</div>
                <div className="text-muted-foreground">Views</div>
              </div>
              <div>
                <div className="font-semibold text-green-600">156</div>
                <div className="text-muted-foreground">Submissions</div>
              </div>
              <div>
                <div className="font-semibold text-purple-600">12.5%</div>
                <div className="text-muted-foreground">Conversion Rate</div>
              </div>
              <div>
                <div className="font-semibold text-orange-600">2.3m</div>
                <div className="text-muted-foreground">Avg. Time</div>
              </div>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
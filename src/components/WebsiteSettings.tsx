import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { WebsiteBuilder } from './website-builder/WebsiteBuilder';
import { 
  Upload, 
  Image, 
  FileText, 
  Shield, 
  Phone, 
  Menu,
  Sliders,
  Camera,
  Palette,
  Type,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Link,
  Video,
  Maximize2,
  Paintbrush,
  Layout
} from 'lucide-react';

interface WebsiteSettingsProps {
  userRole: string;
  onOpenCanvasEditor?: () => void;
}

export function WebsiteSettings({ userRole, onOpenCanvasEditor }: WebsiteSettingsProps) {
  const [selectedColor, setSelectedColor] = useState('#8B5CF6');
  const [activeTab, setActiveTab] = useState('theme');

  const websiteItems = [
    { name: 'Logo', icon: Image, status: 'configured' },
    { name: 'About Us', icon: FileText, status: 'configured' },
    { name: 'Terms & Conditions', icon: FileText, status: 'pending' },
    { name: 'Privacy Policy', icon: Shield, status: 'pending' },
    { name: 'Contact Us', icon: Phone, status: 'configured' },
    { name: 'Footer', icon: Menu, status: 'configured' },
    { name: 'Sliders', icon: Sliders, status: 'pending' },
    { name: 'Photos', icon: Camera, status: 'configured' },
  ];

  const logoTypes = [
    { name: 'Header Logo', description: 'Main logo for website header', size: 'Recommended: 200x60px' },
    { name: 'Footer Logo', description: 'Logo for website footer', size: 'Recommended: 150x45px' },
    { name: 'Fav logo', description: 'Favicon for browser tab', size: 'Required: 32x32px' },
  ];

  const themeColors = [
    '#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5A2B', '#6B7280'
  ];

  return (
    <div className="h-full flex flex-col overflow-hidden">
      {/* Header */}
      <div className="flex-shrink-0 p-6 border-b bg-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-2">Website Settings</h1>
            <p className="text-muted-foreground">Configure your website appearance and content</p>
          </div>
          {onOpenCanvasEditor && (
            <Button onClick={onOpenCanvasEditor} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
              <Maximize2 className="w-4 h-4 mr-2" />
              Open Full Canvas Editor
            </Button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-hidden">
        <div className="h-full grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="bg-black text-white p-3 rounded text-center -mx-6 -mt-6 mb-4">
                  Website setting
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 -mt-4">
                {websiteItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div key={index} className="flex items-center justify-between p-2 hover:bg-gray-50 rounded">
                      <div className="flex items-center space-x-2">
                        <Icon className="w-4 h-4 text-gray-600" />
                        <span className="text-sm">{item.name}</span>
                      </div>
                      <Badge variant={item.status === 'configured' ? 'default' : 'secondary'} className="text-xs">
                        {item.status}
                      </Badge>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-2 flex flex-col overflow-hidden">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col overflow-hidden">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="theme">Theme</TabsTrigger>
              <TabsTrigger value="logos">Logos</TabsTrigger>
              <TabsTrigger value="content">Content</TabsTrigger>
              <TabsTrigger value="editor">Website Builder</TabsTrigger>
            </TabsList>

            <TabsContent value="theme" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle>Theme Settings</CardTitle>
                  <CardDescription>Customize your website's color scheme and appearance</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Theme Color Selection */}
                  <div className="space-y-3">
                    <Label>Theme Color</Label>
                    <div className="flex space-x-2">
                      {themeColors.map((color, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedColor(color)}
                          className={`w-8 h-8 rounded-full border-2 ${
                            selectedColor === color ? 'border-gray-800' : 'border-gray-300'
                          }`}
                          style={{ backgroundColor: color }}
                        />
                      ))}
                    </div>
                    <div className="mt-4 p-4 border rounded-lg" style={{ borderColor: selectedColor }}>
                      <div className="h-2 rounded" style={{ backgroundColor: selectedColor }}></div>
                      <p className="text-sm text-muted-foreground mt-2">Preview of selected theme color</p>
                    </div>
                  </div>

                  {/* Apply Button */}
                  <div className="flex justify-between items-center pt-4 border-t">
                    <p className="text-sm text-muted-foreground">Changes will be applied to your website</p>
                    <Button style={{ backgroundColor: selectedColor, color: 'white' }}>
                      Set Theme Color
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="logos" className="space-y-6 mt-6">
              <div className="space-y-4">
                {logoTypes.map((logo, index) => (
                  <Card key={index}>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            {index === 0 && <span className="text-orange-500 font-medium text-sm">LOGO</span>}
                            <h3 className="font-medium">{logo.name}</h3>
                          </div>
                          <p className="text-sm text-muted-foreground mb-1">{logo.description}</p>
                          <p className="text-xs text-gray-500">{logo.size}</p>
                        </div>
                        <div className="flex items-center space-x-3">
                          {index < 2 && (
                            <div 
                              className="w-12 h-8 rounded" 
                              style={{ 
                                background: `linear-gradient(135deg, ${selectedColor}, #EC4899)` 
                              }}
                            ></div>
                          )}
                          {index === 2 && (
                            <div 
                              className="w-8 h-8 rounded" 
                              style={{ 
                                background: `linear-gradient(135deg, ${selectedColor}, #EC4899)` 
                              }}
                            ></div>
                          )}
                          <Button variant="outline" size="sm">
                            <Upload className="w-4 h-4 mr-2" />
                            UPLOAD
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="content" className="space-y-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-orange-500">About Us</CardTitle>
                  <CardDescription>Edit your About Us page content</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="page-title">Page Title</Label>
                    <Input 
                      id="page-title" 
                      placeholder="About Us Page" 
                      defaultValue="About Us Page"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="page-content">Page Content</Label>
                    <div className="border rounded-lg p-4 min-h-[200px] bg-blue-50">
                      <div className="text-sm text-blue-800">
                        <h3 className="font-medium mb-2">Welcome to MoPro: Your Gateway to Multiple Streams of Income</h3>
                        <p className="mb-4">
                          At MoPro, we believe in empowering every individual to create their own path to financial success. Established on January 04th, 2022, MoPro is not just a company; it's a revolutionary platform designed to be your one-stop destination for diversifying and maximizing your income streams.
                        </p>
                        <h4 className="font-medium mb-2">Our Vision</h4>
                        <p className="mb-4">
                          MoPro envisions a future where every common man can shape their financial destiny. We are committed to making it better lifestyle and a better India by providing a platform that goes beyond conventional boundaries.
                        </p>
                        <h4 className="font-medium mb-2">Our Mission</h4>
                        <p>
                          At MoPro, our mission is to democratize access to financial opportunities. We strive to Empower individuals from all walks of life to take control of their financial well-being and build a secure future.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-between">
                    <Button variant="outline">Preview</Button>
                    <Button>Save Changes</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="editor" className="mt-6 h-full">
              <div className="h-full space-y-4">
                {/* Quick Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={onOpenCanvasEditor}>
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                          <Maximize2 className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold">Full Canvas Editor</h3>
                          <p className="text-sm text-muted-foreground">Professional drag & drop website builder</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                  
                  <Card className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center">
                          <Upload className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold">Import Template</h3>
                          <p className="text-sm text-muted-foreground">Import HTML templates with deep scanning</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
                
                {/* Embedded Builder */}
                <div className="h-96 border rounded-lg overflow-hidden bg-white">
                  <WebsiteBuilder userRole={userRole} />
                </div>
              </div>
            </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
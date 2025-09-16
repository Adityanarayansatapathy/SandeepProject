import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  X,
  Palette,
  Move,
  Settings,
  Copy,
  ChevronUp,
  ChevronDown
} from 'lucide-react';

interface PipelineStage {
  id: string;
  name: string;
  color: string;
  order: number;
  leads: any[];
}

interface Pipeline {
  id: string;
  name: string;
  stages: PipelineStage[];
}

interface PipelineSettingsProps {
  isOpen: boolean;
  onClose: () => void;
  pipelines: Pipeline[];
  activePipelineId: string;
  onPipelineUpdate: (pipelines: Pipeline[]) => void;
  onPipelineSelect: (pipelineId: string) => void;
}

export function PipelineSettings({
  isOpen,
  onClose,
  pipelines,
  activePipelineId,
  onPipelineUpdate,
  onPipelineSelect
}: PipelineSettingsProps) {
  const [localPipelines, setLocalPipelines] = useState<Pipeline[]>(pipelines);
  const [newPipelineName, setNewPipelineName] = useState('');
  const [editingStage, setEditingStage] = useState<{ pipelineId: string; stageId: string } | null>(null);
  const [newStageName, setNewStageName] = useState('');
  const [newStageColor, setNewStageColor] = useState('#3b82f6');

  const predefinedColors = [
    '#3b82f6', // Blue
    '#10b981', // Green  
    '#f59e0b', // Yellow
    '#ef4444', // Red
    '#8b5cf6', // Purple
    '#06b6d4', // Cyan
    '#84cc16', // Lime
    '#f97316', // Orange
    '#ec4899', // Pink
    '#6366f1'  // Indigo
  ];

  const defaultStages = [
    { name: 'New Lead', color: '#3b82f6' },
    { name: 'Contacted', color: '#10b981' },
    { name: 'Qualified', color: '#f59e0b' },
    { name: 'Proposal', color: '#8b5cf6' },
    { name: 'Closed Won', color: '#10b981' },
    { name: 'Closed Lost', color: '#ef4444' }
  ];

  const createNewPipeline = () => {
    if (!newPipelineName.trim()) return;

    const newPipeline: Pipeline = {
      id: Date.now().toString(),
      name: newPipelineName,
      stages: defaultStages.map((stage, index) => ({
        id: `${Date.now()}-${index}`,
        name: stage.name,
        color: stage.color,
        order: index + 1,
        leads: []
      }))
    };

    const updatedPipelines = [...localPipelines, newPipeline];
    setLocalPipelines(updatedPipelines);
    setNewPipelineName('');
    onPipelineSelect(newPipeline.id);
  };

  const deletePipeline = (pipelineId: string) => {
    if (localPipelines.length <= 1) {
      alert('You must have at least one pipeline');
      return;
    }

    const updatedPipelines = localPipelines.filter(p => p.id !== pipelineId);
    setLocalPipelines(updatedPipelines);
    
    if (pipelineId === activePipelineId) {
      onPipelineSelect(updatedPipelines[0].id);
    }
  };

  const addStage = (pipelineId: string) => {
    if (!newStageName.trim()) return;

    const pipeline = localPipelines.find(p => p.id === pipelineId);
    if (!pipeline) return;

    const newStage: PipelineStage = {
      id: Date.now().toString(),
      name: newStageName,
      color: newStageColor,
      order: pipeline.stages.length + 1,
      leads: []
    };

    const updatedPipelines = localPipelines.map(p => 
      p.id === pipelineId 
        ? { ...p, stages: [...p.stages, newStage] }
        : p
    );

    setLocalPipelines(updatedPipelines);
    setNewStageName('');
    setNewStageColor('#3b82f6');
  };

  const updateStage = (pipelineId: string, stageId: string, updates: Partial<PipelineStage>) => {
    const updatedPipelines = localPipelines.map(pipeline => 
      pipeline.id === pipelineId 
        ? {
            ...pipeline,
            stages: pipeline.stages.map(stage => 
              stage.id === stageId ? { ...stage, ...updates } : stage
            )
          }
        : pipeline
    );

    setLocalPipelines(updatedPipelines);
  };

  const deleteStage = (pipelineId: string, stageId: string) => {
    const pipeline = localPipelines.find(p => p.id === pipelineId);
    if (!pipeline || pipeline.stages.length <= 2) {
      alert('You must have at least 2 stages in a pipeline');
      return;
    }

    const stage = pipeline.stages.find(s => s.id === stageId);
    if (stage && stage.leads.length > 0) {
      if (!confirm('This stage contains leads. Are you sure you want to delete it?')) {
        return;
      }
    }

    const updatedPipelines = localPipelines.map(p => 
      p.id === pipelineId 
        ? { ...p, stages: p.stages.filter(s => s.id !== stageId) }
        : p
    );

    setLocalPipelines(updatedPipelines);
  };

  const moveStage = (pipelineId: string, stageId: string, direction: 'up' | 'down') => {
    const pipeline = localPipelines.find(p => p.id === pipelineId);
    if (!pipeline) return;

    const stages = [...pipeline.stages];
    const currentIndex = stages.findIndex(s => s.id === stageId);
    
    if (currentIndex === -1) return;
    if (direction === 'up' && currentIndex === 0) return;
    if (direction === 'down' && currentIndex === stages.length - 1) return;

    const targetIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;
    
    // Swap stages
    [stages[currentIndex], stages[targetIndex]] = [stages[targetIndex], stages[currentIndex]];
    
    // Update order numbers
    stages.forEach((stage, index) => {
      stage.order = index + 1;
    });

    const updatedPipelines = localPipelines.map(p => 
      p.id === pipelineId ? { ...p, stages } : p
    );

    setLocalPipelines(updatedPipelines);
  };

  const duplicatePipeline = (pipelineId: string) => {
    const pipeline = localPipelines.find(p => p.id === pipelineId);
    if (!pipeline) return;

    const duplicatedPipeline: Pipeline = {
      id: Date.now().toString(),
      name: `${pipeline.name} (Copy)`,
      stages: pipeline.stages.map(stage => ({
        ...stage,
        id: `${Date.now()}-${stage.id}`,
        leads: [] // Don't copy leads
      }))
    };

    const updatedPipelines = [...localPipelines, duplicatedPipeline];
    setLocalPipelines(updatedPipelines);
  };

  const saveChanges = () => {
    onPipelineUpdate(localPipelines);
    onClose();
  };

  const activePipeline = localPipelines.find(p => p.id === activePipelineId);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle>Pipeline Settings</DialogTitle>
          <DialogDescription>
            Manage your sales pipelines and stages
          </DialogDescription>
        </DialogHeader>

        <div className="flex-1 overflow-hidden">
          <Tabs defaultValue="stages" className="h-full flex flex-col">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="stages">Manage Stages</TabsTrigger>
              <TabsTrigger value="pipelines">Manage Pipelines</TabsTrigger>
            </TabsList>

            <TabsContent value="stages" className="flex-1 overflow-auto space-y-6">
              {activePipeline && (
                <>
                  {/* Current Pipeline Info */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center justify-between">
                        <span>{activePipeline.name}</span>
                        <Badge variant="secondary">{activePipeline.stages.length} stages</Badge>
                      </CardTitle>
                      <CardDescription>
                        Configure the stages for your sales process
                      </CardDescription>
                    </CardHeader>
                  </Card>

                  {/* Add New Stage */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Add New Stage</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-end space-x-4">
                        <div className="flex-1">
                          <Label>Stage Name</Label>
                          <Input
                            placeholder="Enter stage name"
                            value={newStageName}
                            onChange={(e) => setNewStageName(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && addStage(activePipelineId)}
                          />
                        </div>
                        <div>
                          <Label>Color</Label>
                          <div className="flex items-center space-x-2">
                            <Input
                              type="color"
                              value={newStageColor}
                              onChange={(e) => setNewStageColor(e.target.value)}
                              className="w-16 h-10"
                            />
                            <div className="flex space-x-1">
                              {predefinedColors.slice(0, 5).map(color => (
                                <button
                                  key={color}
                                  className="w-6 h-6 rounded-full border-2 border-gray-300"
                                  style={{ backgroundColor: color }}
                                  onClick={() => setNewStageColor(color)}
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                        <Button onClick={() => addStage(activePipelineId)} disabled={!newStageName.trim()}>
                          <Plus className="w-4 h-4 mr-1" />
                          Add Stage
                        </Button>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Existing Stages */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Current Stages</CardTitle>
                      <CardDescription>
                        Drag to reorder, or use the arrow buttons to move stages
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        {activePipeline.stages
                          .sort((a, b) => a.order - b.order)
                          .map((stage, index) => (
                            <div key={stage.id} className="flex items-center space-x-4 p-3 border rounded-lg">
                              {/* Stage Info */}
                              <div 
                                className="w-4 h-4 rounded-full flex-shrink-0"
                                style={{ backgroundColor: stage.color }}
                              />
                              
                              {editingStage?.stageId === stage.id ? (
                                <div className="flex-1 flex items-center space-x-2">
                                  <Input
                                    value={stage.name}
                                    onChange={(e) => updateStage(activePipelineId, stage.id, { name: e.target.value })}
                                    className="flex-1"
                                  />
                                  <Input
                                    type="color"
                                    value={stage.color}
                                    onChange={(e) => updateStage(activePipelineId, stage.id, { color: e.target.value })}
                                    className="w-16"
                                  />
                                  <Button 
                                    size="sm" 
                                    onClick={() => setEditingStage(null)}
                                  >
                                    <Save className="w-4 h-4" />
                                  </Button>
                                </div>
                              ) : (
                                <>
                                  <div className="flex-1">
                                    <div className="font-medium">{stage.name}</div>
                                    <div className="text-sm text-muted-foreground">
                                      {stage.leads.length} leads
                                    </div>
                                  </div>
                                  
                                  {/* Stage Actions */}
                                  <div className="flex items-center space-x-1">
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={() => moveStage(activePipelineId, stage.id, 'up')}
                                      disabled={index === 0}
                                    >
                                      <ChevronUp className="w-4 h-4" />
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={() => moveStage(activePipelineId, stage.id, 'down')}
                                      disabled={index === activePipeline.stages.length - 1}
                                    >
                                      <ChevronDown className="w-4 h-4" />
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={() => setEditingStage({ pipelineId: activePipelineId, stageId: stage.id })}
                                    >
                                      <Edit3 className="w-4 h-4" />
                                    </Button>
                                    <Button
                                      size="sm"
                                      variant="ghost"
                                      onClick={() => deleteStage(activePipelineId, stage.id)}
                                      className="text-red-600 hover:text-red-700"
                                    >
                                      <Trash2 className="w-4 h-4" />
                                    </Button>
                                  </div>
                                </>
                              )}
                            </div>
                          ))}
                      </div>
                    </CardContent>
                  </Card>
                </>
              )}
            </TabsContent>

            <TabsContent value="pipelines" className="flex-1 overflow-auto space-y-6">
              {/* Create New Pipeline */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Create New Pipeline</CardTitle>
                  <CardDescription>
                    Create a new sales pipeline with default stages
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-end space-x-4">
                    <div className="flex-1">
                      <Label>Pipeline Name</Label>
                      <Input
                        placeholder="Enter pipeline name"
                        value={newPipelineName}
                        onChange={(e) => setNewPipelineName(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && createNewPipeline()}
                      />
                    </div>
                    <Button onClick={createNewPipeline} disabled={!newPipelineName.trim()}>
                      <Plus className="w-4 h-4 mr-1" />
                      Create Pipeline
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Existing Pipelines */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Existing Pipelines</CardTitle>
                  <CardDescription>
                    Manage your sales pipelines
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {localPipelines.map((pipeline) => (
                      <div key={pipeline.id} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center space-x-3">
                            <h4 className="font-medium">{pipeline.name}</h4>
                            {pipeline.id === activePipelineId && (
                              <Badge>Active</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">
                            {pipeline.stages.length} stages • {
                              pipeline.stages.reduce((total, stage) => total + stage.leads.length, 0)
                            } total leads
                          </p>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          {pipeline.id !== activePipelineId && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => onPipelineSelect(pipeline.id)}
                            >
                              Select
                            </Button>
                          )}
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => duplicatePipeline(pipeline.id)}
                          >
                            <Copy className="w-4 h-4" />
                          </Button>
                          <Button
                            size="sm"
                            variant="ghost"
                            onClick={() => deletePipeline(pipeline.id)}
                            disabled={localPipelines.length <= 1}
                            className="text-red-600 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        <div className="flex justify-end space-x-2 pt-4 border-t">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={saveChanges}>
            <Save className="w-4 h-4 mr-1" />
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
import React, { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { LeadCard } from './LeadCard';
import { PipelineSettings } from './PipelineSettings';
import { 
  Plus, 
  Settings, 
  MoreVertical,
  Filter,
  Search,
  Users,
  DollarSign,
  TrendingUp,
  Calendar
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

interface PipelineStage {
  id: string;
  name: string;
  color: string;
  order: number;
  leads: Lead[];
}

interface Pipeline {
  id: string;
  name: string;
  stages: PipelineStage[];
}

interface PipelineBoardProps {
  initialPipelines?: Pipeline[];
  onLeadUpdate?: (leadId: string, updates: Partial<Lead>) => void;
  onLeadMove?: (leadId: string, fromStage: string, toStage: string) => void;
  onStageUpdate?: (pipelineId: string, stages: PipelineStage[]) => void;
}

export function PipelineBoard({ 
  initialPipelines = [], 
  onLeadUpdate, 
  onLeadMove, 
  onStageUpdate 
}: PipelineBoardProps) {
  const [pipelines, setPipelines] = useState<Pipeline[]>(initialPipelines.length > 0 ? initialPipelines : [
    {
      id: '1',
      name: 'Sales Pipeline',
      stages: [
        {
          id: 'enquiry',
          name: 'Enquiry',
          color: '#3b82f6',
          order: 1,
          leads: [
            {
              id: '1',
              name: 'Rahul Sharma',
              email: 'rahul@example.com',
              phone: '+91 9876543210',
              company: 'Tech Solutions Inc',
              value: 25000,
              source: 'Website',
              assignedTo: 'John Doe',
              createdAt: '2024-01-15',
              lastContact: '2024-01-15',
              notes: ['Initial inquiry about our services'],
              tags: ['hot-lead', 'enterprise']
            },
            {
              id: '2',
              name: 'Priya Singh',
              email: 'priya@example.com',
              phone: '+91 9876543211',
              company: 'Digital Marketing Co',
              value: 15000,
              source: 'WhatsApp',
              assignedTo: 'Sarah Wilson',
              createdAt: '2024-01-14',
              lastContact: '2024-01-16',
              notes: ['Interested in premium package'],
              tags: ['warm-lead']
            }
          ]
        },
        {
          id: 'interested',
          name: 'Interested',
          color: '#10b981',
          order: 2,
          leads: [
            {
              id: '3',
              name: 'Amit Kumar',
              email: 'amit@example.com',
              phone: '+91 9876543212',
              company: 'StartupXYZ',
              value: 32000,
              source: 'Email Campaign',
              assignedTo: 'Mike Johnson',
              createdAt: '2024-01-13',
              lastContact: '2024-01-17',
              notes: ['Had demo call', 'Requested pricing'],
              tags: ['qualified', 'startup']
            }
          ]
        },
        {
          id: 'not-interested',
          name: 'Not Interested',
          color: '#ef4444',
          order: 3,
          leads: []
        },
        {
          id: 'hold',
          name: 'Hold',
          color: '#f59e0b',
          order: 4,
          leads: []
        },
        {
          id: 'closed',
          name: 'Closed',
          color: '#8b5cf6',
          order: 5,
          leads: [
            {
              id: '4',
              name: 'Sneha Patel',
              email: 'sneha@example.com',
              phone: '+91 9876543213',
              company: 'Enterprise Corp',
              value: 78000,
              source: 'Phone Call',
              assignedTo: 'Emily Brown',
              createdAt: '2024-01-12',
              lastContact: '2024-01-18',
              notes: ['Deal closed successfully', 'Annual contract signed'],
              tags: ['closed-won', 'enterprise', 'annual']
            }
          ]
        }
      ]
    }
  ]);

  const [activePipeline, setActivePipeline] = useState<string>(pipelines[0]?.id || '');
  const [draggedLead, setDraggedLead] = useState<{ leadId: string; stageId: string } | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterAssignee, setFilterAssignee] = useState<string>('all');

  const currentPipeline = pipelines.find(p => p.id === activePipeline);

  const handleDragStart = (leadId: string, stageId: string) => {
    setDraggedLead({ leadId, stageId });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetStageId: string) => {
    e.preventDefault();
    
    if (!draggedLead || draggedLead.stageId === targetStageId) {
      setDraggedLead(null);
      return;
    }

    const { leadId, stageId: sourceStageId } = draggedLead;
    
    setPipelines(prevPipelines => {
      return prevPipelines.map(pipeline => {
        if (pipeline.id !== activePipeline) return pipeline;
        
        const updatedStages = pipeline.stages.map(stage => {
          if (stage.id === sourceStageId) {
            // Remove lead from source stage
            return {
              ...stage,
              leads: stage.leads.filter(lead => lead.id !== leadId)
            };
          } else if (stage.id === targetStageId) {
            // Add lead to target stage
            const leadToMove = pipeline.stages
              .find(s => s.id === sourceStageId)
              ?.leads.find(l => l.id === leadId);
            
            if (leadToMove) {
              return {
                ...stage,
                leads: [...stage.leads, leadToMove]
              };
            }
          }
          return stage;
        });

        return { ...pipeline, stages: updatedStages };
      });
    });

    onLeadMove?.(leadId, sourceStageId, targetStageId);
    setDraggedLead(null);
  };

  const handleLeadUpdate = (leadId: string, updates: Partial<Lead>) => {
    setPipelines(prevPipelines => {
      return prevPipelines.map(pipeline => ({
        ...pipeline,
        stages: pipeline.stages.map(stage => ({
          ...stage,
          leads: stage.leads.map(lead => 
            lead.id === leadId ? { ...lead, ...updates } : lead
          )
        }))
      }));
    });

    onLeadUpdate?.(leadId, updates);
  };

  const handleAddLead = (stageId: string) => {
    // This would open a dialog to add a new lead
    console.log('Add lead to stage:', stageId);
  };

  const getStageStats = (stage: PipelineStage) => {
    const totalValue = stage.leads.reduce((sum, lead) => sum + lead.value, 0);
    const leadCount = stage.leads.length;
    return { totalValue, leadCount };
  };

  const getPipelineStats = () => {
    if (!currentPipeline) return { totalLeads: 0, totalValue: 0, conversionRate: 0 };

    const totalLeads = currentPipeline.stages.reduce((sum, stage) => sum + stage.leads.length, 0);
    const totalValue = currentPipeline.stages.reduce((sum, stage) => 
      sum + stage.leads.reduce((stageSum, lead) => stageSum + lead.value, 0), 0
    );
    const closedStage = currentPipeline.stages.find(s => s.name.toLowerCase().includes('closed'));
    const closedLeads = closedStage?.leads.length || 0;
    const conversionRate = totalLeads > 0 ? Math.round((closedLeads / totalLeads) * 100) : 0;

    return { totalLeads, totalValue, conversionRate };
  };

  const filteredStages = currentPipeline?.stages.map(stage => ({
    ...stage,
    leads: stage.leads.filter(lead => {
      const matchesSearch = lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           lead.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           lead.company?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           '';
      const matchesAssignee = filterAssignee === 'all' || lead.assignedTo === filterAssignee;
      return matchesSearch && matchesAssignee;
    })
  })) || [];

  const stats = getPipelineStats();

  if (!currentPipeline) {
    return (
      <div className="text-center py-12">
        <h3 className="text-lg font-semibold mb-2">No Pipeline Found</h3>
        <p className="text-muted-foreground mb-4">Create your first pipeline to start managing leads</p>
        <Button onClick={() => setShowSettings(true)}>
          <Plus className="w-4 h-4 mr-2" />
          Create Pipeline
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Lead Pipeline</h2>
          <p className="text-muted-foreground">Manage leads through your sales process</p>
        </div>
        <div className="flex items-center space-x-2">
          <Button variant="outline" onClick={() => setShowSettings(true)}>
            <Settings className="w-4 h-4 mr-2" />
            Pipeline Settings
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Leads</p>
                <p className="text-3xl font-bold text-gradient">{stats.totalLeads}</p>
              </div>
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pipeline Value</p>
                <p className="text-3xl font-bold text-gradient">₹{stats.totalValue.toLocaleString()}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Conversion Rate</p>
                <p className="text-3xl font-bold text-gradient">{stats.conversionRate}%</p>
              </div>
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input
                type="text"
                placeholder="Search leads by name, email, or company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <select
              value={filterAssignee}
              onChange={(e) => setFilterAssignee(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="all">All Assignees</option>
              <option value="John Doe">John Doe</option>
              <option value="Sarah Wilson">Sarah Wilson</option>
              <option value="Mike Johnson">Mike Johnson</option>
              <option value="Emily Brown">Emily Brown</option>
            </select>
          </div>
        </CardContent>
      </Card>

      {/* Pipeline Board */}
      <div className="overflow-x-auto">
        <div className="flex space-x-6 min-w-max pb-4">
          {filteredStages.map((stage) => {
            const stats = getStageStats(stage);
            return (
              <div
                key={stage.id}
                className="w-80 flex-shrink-0"
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, stage.id)}
              >
                <Card className="h-full">
                  <CardHeader className="pb-3" style={{ backgroundColor: `${stage.color}15` }}>
                    <div className="flex items-center justify-between">
                      <div>
                        <CardTitle 
                          className="flex items-center space-x-2"
                          style={{ color: stage.color }}
                        >
                          <span>{stage.name}</span>
                          <Badge variant="secondary">{stats.leadCount}</Badge>
                        </CardTitle>
                        <CardDescription>
                          ₹{stats.totalValue.toLocaleString()} total value
                        </CardDescription>
                      </div>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleAddLead(stage.id)}
                      >
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardHeader>
                  <CardContent className="p-3 space-y-3 min-h-[200px] max-h-[600px] overflow-y-auto">
                    {stage.leads.length === 0 ? (
                      <div className="text-center py-8 text-muted-foreground">
                        <div 
                          className="w-16 h-16 rounded-full mx-auto mb-3 flex items-center justify-center"
                          style={{ backgroundColor: `${stage.color}15` }}
                        >
                          <Users className="w-6 h-6" style={{ color: stage.color }} />
                        </div>
                        <p className="text-sm">No leads in this stage</p>
                        <Button
                          size="sm"
                          variant="outline"
                          className="mt-2"
                          onClick={() => handleAddLead(stage.id)}
                        >
                          Add Lead
                        </Button>
                      </div>
                    ) : (
                      stage.leads.map((lead) => (
                        <LeadCard
                          key={lead.id}
                          lead={lead}
                          stageColor={stage.color}
                          onUpdate={(updates) => handleLeadUpdate(lead.id, updates)}
                          onDragStart={() => handleDragStart(lead.id, stage.id)}
                          isDragged={draggedLead?.leadId === lead.id}
                        />
                      ))
                    )}
                  </CardContent>
                </Card>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pipeline Settings Dialog */}
      <PipelineSettings
        isOpen={showSettings}
        onClose={() => setShowSettings(false)}
        pipelines={pipelines}
        activePipelineId={activePipeline}
        onPipelineUpdate={(updatedPipelines) => {
          setPipelines(updatedPipelines);
          onStageUpdate?.(activePipeline, updatedPipelines.find(p => p.id === activePipeline)?.stages || []);
        }}
        onPipelineSelect={setActivePipeline}
      />
    </div>
  );
}
import { 
  Building2, 
  MapPin, 
  MoreVertical, 
  Plus,
  ExternalLink,
  ShieldCheck,
  Search
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Entity } from "@/src/types";
import { motion } from "motion/react";

const mockEntities: Entity[] = [
  {
    id: '1',
    name: 'Metropolis Hospitality Group',
    type: 'Corporation',
    status: 'Active',
    locations: [
      { id: 'l1', name: 'Downtown Bistro', address: '123 Main St, Metropolis', complianceScore: 98, lastInspection: '2026-03-10' },
      { id: 'l2', name: 'North Branch Hotel', address: '456 Park Ave, Metropolis', complianceScore: 85, lastInspection: '2026-02-15' },
    ]
  },
  {
    id: '2',
    name: 'Urban Logistics LLC',
    type: 'LLC',
    status: 'Active',
    locations: [
      { id: 'l3', name: 'Westside Hub', address: '789 Industrial Way, Metropolis', complianceScore: 92, lastInspection: '2026-03-22' },
    ]
  },
];

export function Entities() {
  return (
    <div className="space-y-8 p-8">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">Business Entities</h1>
          <p className="text-muted-foreground">Manage your corporate structure and physical locations.</p>
        </div>
        <Button className="gap-2">
          <Plus className="h-4 w-4" /> Add Entity
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search entities or locations..." className="pl-9" />
        </div>
      </div>

      <div className="space-y-6">
        {mockEntities.map((entity) => (
          <Card key={entity.id} className="border-border/50 shadow-sm overflow-hidden">
            <CardHeader className="bg-muted/30 border-b border-border/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-lg">
                    <Building2 className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-lg">{entity.name}</CardTitle>
                    <CardDescription>{entity.type} • {entity.locations.length} Locations</CardDescription>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-emerald-500/10 text-emerald-600 border-emerald-200">
                    {entity.status}
                  </Badge>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="pl-6">Location Name</TableHead>
                    <TableHead>Address</TableHead>
                    <TableHead>Compliance Score</TableHead>
                    <TableHead>Last Inspection</TableHead>
                    <TableHead className="text-right pr-6">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {entity.locations.map((location) => (
                    <TableRow key={location.id} className="group">
                      <TableCell className="pl-6 font-medium">
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3 w-3 text-muted-foreground" />
                          {location.name}
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{location.address}</TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-2 bg-muted rounded-full overflow-hidden">
                            <motion.div 
                              initial={{ width: 0 }}
                              animate={{ width: `${location.complianceScore}%` }}
                              className={`h-full ${
                                location.complianceScore >= 90 ? 'bg-emerald-500' : 
                                location.complianceScore >= 80 ? 'bg-amber-500' : 'bg-rose-500'
                              }`}
                            />
                          </div>
                          <span className="text-xs font-semibold">{location.complianceScore}%</span>
                        </div>
                      </TableCell>
                      <TableCell className="text-muted-foreground">{location.lastInspection}</TableCell>
                      <TableCell className="text-right pr-6">
                        <Button variant="ghost" size="sm" className="gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          View Details <ExternalLink className="h-3 w-3" />
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}

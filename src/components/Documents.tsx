import { 
  FileText, 
  Search, 
  Filter, 
  Download, 
  MoreHorizontal, 
  FileBadge, 
  ShieldCheck, 
  AlertTriangle, 
  Calendar, 
  Upload,
  Clock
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Document } from "@/src/types";

const mockDocuments: Document[] = [
  { id: '1', name: 'Health Permit 2026', type: 'Permit', status: 'Valid', expiryDate: '2026-12-31', entityId: '1', locationId: 'l1' },
  { id: '2', name: 'Liquor License - Main', type: 'License', status: 'Expiring Soon', expiryDate: '2026-05-15', entityId: '1', locationId: 'l1' },
  { id: '3', name: 'Fire Inspection Report Q1', type: 'Inspection', status: 'Valid', expiryDate: '2027-03-10', entityId: '1', locationId: 'l2' },
  { id: '4', name: 'Business Operating License', type: 'License', status: 'Expired', expiryDate: '2026-03-01', entityId: '2', locationId: 'l3' },
  { id: '5', name: 'Safety Compliance Cert', type: 'Other', status: 'Valid', expiryDate: '2028-01-20', entityId: '2', locationId: 'l3' },
];

export function Documents() {
  return (
    <div className="space-y-8 p-8">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-2">
          <h1 className="text-3xl font-bold tracking-tight">Document Management</h1>
          <p className="text-muted-foreground">Secure repository for permits, licenses, and inspection records.</p>
        </div>
        <Button className="gap-2">
          <Upload className="h-4 w-4" /> Upload Document
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search documents..." className="pl-9" />
        </div>
        <Button variant="outline" className="gap-2">
          <Filter className="h-4 w-4" /> Filter
        </Button>
      </div>

      <Card className="border-border/50 shadow-sm">
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="pl-6">Document Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Expiry Date</TableHead>
                <TableHead>Location</TableHead>
                <TableHead className="text-right pr-6">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockDocuments.map((doc) => (
                <TableRow key={doc.id}>
                  <TableCell className="pl-6 font-medium">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${
                        doc.type === 'Permit' ? 'bg-blue-500/10 text-blue-600' :
                        doc.type === 'License' ? 'bg-purple-500/10 text-purple-600' :
                        doc.type === 'Inspection' ? 'bg-amber-500/10 text-amber-600' :
                        'bg-slate-500/10 text-slate-600'
                      }`}>
                        <FileText className="h-4 w-4" />
                      </div>
                      {doc.name}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="font-normal">
                      {doc.type}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {doc.status === 'Valid' && <ShieldCheck className="h-4 w-4 text-emerald-500" />}
                      {doc.status === 'Expiring Soon' && <Clock className="h-4 w-4 text-amber-500" />}
                      {doc.status === 'Expired' && <AlertTriangle className="h-4 w-4 text-rose-500" />}
                      <span className={`text-sm ${
                        doc.status === 'Valid' ? 'text-emerald-600' :
                        doc.status === 'Expiring Soon' ? 'text-amber-600' :
                        'text-rose-600'
                      }`}>
                        {doc.status}
                      </span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Calendar className="h-3 w-3" />
                      {doc.expiryDate}
                    </div>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {doc.locationId === 'l1' ? 'Downtown Bistro' : 
                     doc.locationId === 'l2' ? 'North Branch Hotel' : 'Westside Hub'}
                  </TableCell>
                  <TableCell className="text-right pr-6">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem className="gap-2">
                          <Download className="h-4 w-4" /> Download
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2">
                          <FileBadge className="h-4 w-4" /> View Certificate
                        </DropdownMenuItem>
                        <DropdownMenuItem className="gap-2 text-rose-600">
                          Archive Document
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}

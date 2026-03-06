
"use client"

import { useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ShieldCheck, Download, Share2, Printer, MapPin, Calendar, User } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export default function ReportPage() {
  const { id } = useParams()

  return (
    <div className="min-h-screen bg-muted/20 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between no-print">
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-headline font-bold">Inspection Report</h1>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm"><Share2 className="mr-2 h-4 w-4" /> Share</Button>
            <Button variant="outline" size="sm" onClick={() => window.print()}><Printer className="mr-2 h-4 w-4" /> Print</Button>
            <Button size="sm"><Download className="mr-2 h-4 w-4" /> Download PDF</Button>
          </div>
        </div>

        {/* Paper Container */}
        <Card className="bg-white text-black shadow-2xl border-0 rounded-none md:rounded-lg overflow-hidden">
          <CardContent className="p-0">
            {/* Cover Page Section */}
            <div className="bg-slate-900 p-12 text-white flex flex-col justify-between min-h-[400px]">
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <h2 className="text-4xl font-headline font-bold">Riesgos Connect</h2>
                  <p className="text-slate-400">Physical Security Audit Report</p>
                </div>
                <div className="bg-primary px-4 py-1 rounded text-sm font-mono">
                  {id}
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-5xl font-headline font-bold mb-4">Global Data Center B</h3>
                  <div className="grid grid-cols-2 gap-8">
                    <div className="flex items-center gap-2 text-slate-400">
                      <MapPin className="h-4 w-4" />
                      <span>Facility Location: Ashburn, VA - Sector 4</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <Calendar className="h-4 w-4" />
                      <span>Audit Date: May 24, 2024</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <User className="h-4 w-4" />
                      <span>Inspector: Alex Rodriguez</span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-400">
                      <ShieldCheck className="h-4 w-4" />
                      <span>Certification: Level 3 Advanced Auditor</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Section */}
            <div className="p-12 space-y-12">
              {/* Methodology */}
              <section className="space-y-4">
                <h3 className="text-2xl font-bold border-b-2 border-slate-100 pb-2">Audit Methodology</h3>
                <p className="text-slate-600 leading-relaxed">
                  This assessment was conducted using a dual-matrix approach combining the 5x5 Probability-Impact Matrix for immediate threat assessment and the Refined Mosler Matrix for long-term operational resilience calculation. All modules were evaluated on-site with physical testing of access controls and perimeter integrity.
                </p>
              </section>

              {/* Summary table */}
              <section className="space-y-6">
                <h3 className="text-2xl font-bold border-b-2 border-slate-100 pb-2">Risk Distribution</h3>
                <div className="grid grid-cols-4 gap-4">
                  <div className="border p-4 rounded text-center space-y-1">
                    <p className="text-xs font-bold text-slate-400 uppercase">Perimeter</p>
                    <p className="text-xl font-bold text-red-600">High</p>
                  </div>
                  <div className="border p-4 rounded text-center space-y-1">
                    <p className="text-xs font-bold text-slate-400 uppercase">Access</p>
                    <p className="text-xl font-bold text-orange-600">Med-High</p>
                  </div>
                  <div className="border p-4 rounded text-center space-y-1">
                    <p className="text-xs font-bold text-slate-400 uppercase">Surveillance</p>
                    <p className="text-xl font-bold text-green-600">Low</p>
                  </div>
                  <div className="border p-4 rounded text-center space-y-1">
                    <p className="text-xs font-bold text-slate-400 uppercase">Lighting</p>
                    <p className="text-xl font-bold text-green-600">Low</p>
                  </div>
                </div>
              </section>

              {/* Recommendations Table */}
              <section className="space-y-6">
                <h3 className="text-2xl font-bold border-b-2 border-slate-100 pb-2">Priority Action Plan</h3>
                <Table>
                  <TableHeader>
                    <TableRow className="bg-slate-50">
                      <TableHead className="w-[100px]">Priority</TableHead>
                      <TableHead>Recommendation</TableHead>
                      <TableHead>Strategy</TableHead>
                      <TableHead className="text-right">Estimated Effort</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    <TableRow>
                      <TableCell><Badge className="bg-red-600">High</Badge></TableCell>
                      <TableCell className="font-medium">Install microwave barrier at North perimeter junction</TableCell>
                      <TableCell>Mitigation</TableCell>
                      <TableCell className="text-right">Medium</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell><Badge className="bg-orange-600">Medium</Badge></TableCell>
                      <TableCell className="font-medium">Update biometric terminal firmware (Batch 2024-A)</TableCell>
                      <TableCell>Avoidance</TableCell>
                      <TableCell className="text-right">Low</TableCell>
                    </TableRow>
                    <TableRow>
                      <TableCell><Badge className="bg-slate-400">Low</Badge></TableCell>
                      <TableCell className="font-medium">Implement secondary verification for VIP visitors</TableCell>
                      <TableCell>Acceptance</TableCell>
                      <TableCell className="text-right">Low</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </section>

              {/* Signature section */}
              <section className="pt-24 flex justify-between items-end">
                <div className="w-64 border-t-2 border-slate-900 pt-2">
                  <p className="text-sm font-bold">Alex Rodriguez</p>
                  <p className="text-xs text-slate-500">Lead Security Inspector</p>
                </div>
                <div className="w-64 border-t-2 border-slate-900 pt-2">
                  <p className="text-sm font-bold">Facility Manager Signature</p>
                  <p className="text-xs text-slate-500">Acknowledgment of Findings</p>
                </div>
              </section>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

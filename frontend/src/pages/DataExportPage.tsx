import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Loader2, FileDown, FileText, FileJson, FileSpreadsheet, Download, CheckCircle2 } from 'lucide-react';
import { useActor } from '@/hooks/useActor';
import { toast } from 'sonner';

/**
 * Data Export page enabling users to export data in CSV, PDF, and JSON formats with glass UI styling
 */
export default function DataExportPage() {
  const { actor } = useActor();
  const [exporting, setExporting] = useState<'csv' | 'pdf' | 'json' | null>(null);

  const handleExport = async (format: 'csv' | 'pdf' | 'json') => {
    if (!actor) {
      toast.error('Backend not available');
      return;
    }

    setExporting(format);

    try {
      let data: string;
      let filename: string;
      let mimeType: string;

      switch (format) {
        case 'csv':
          data = await actor.exportCsv();
          filename = `products-export-${Date.now()}.csv`;
          mimeType = 'text/csv';
          break;
        case 'pdf':
          data = await actor.exportPdf();
          filename = `products-export-${Date.now()}.txt`;
          mimeType = 'text/plain';
          break;
        case 'json':
          data = await actor.exportJson();
          filename = `products-export-${Date.now()}.json`;
          mimeType = 'application/json';
          break;
      }

      // Create download link
      const blob = new Blob([data], { type: mimeType });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      toast.success(`${format.toUpperCase()} export completed successfully`);
    } catch (error: any) {
      toast.error(error.message || `Failed to export ${format.toUpperCase()}`);
      console.error('Export error:', error);
    } finally {
      setExporting(null);
    }
  };

  const exportFormats = [
    {
      id: 'csv',
      title: 'CSV Export',
      description: 'Export optimized prices in spreadsheet format',
      icon: FileSpreadsheet,
      features: [
        'Compatible with Excel and Google Sheets',
        'Includes all product fields',
        'Optimized for bulk price updates',
        'Easy to import into other systems',
      ],
      color: 'text-green-600 dark:text-green-400',
    },
    {
      id: 'pdf',
      title: 'PDF Export',
      description: 'Export formatted product data as PDF document',
      icon: FileText,
      features: [
        'Professional formatted layout',
        'Includes product details',
        'Ready for printing or sharing',
        'Human-readable format',
      ],
      color: 'text-red-600 dark:text-red-400',
    },
    {
      id: 'json',
      title: 'JSON Export',
      description: 'Export data for API integration',
      icon: FileJson,
      features: [
        'Machine-readable format',
        'Perfect for API integration',
        'Includes all metadata',
        'Easy to parse programmatically',
      ],
      color: 'text-blue-600 dark:text-blue-400',
    },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Page header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Data Export</h2>
        <p className="text-muted-foreground mt-1">Export your product data in multiple formats</p>
      </div>

      {/* Info alert */}
      <Alert className="border-primary/30 bg-primary/5 backdrop-blur-sm">
        <Download className="h-4 w-4 text-primary" />
        <AlertDescription>
          <strong>Export Options:</strong> Choose the format that best suits your needs. All exports include your current product data with pricing recommendations.
        </AlertDescription>
      </Alert>

      {/* Export format cards */}
      <div className="grid gap-6 md:grid-cols-3">
        {exportFormats.map((format) => (
          <Card key={format.id} className="backdrop-blur-sm bg-card/50 border-border/50 transition-all duration-300 hover:shadow-lg hover:scale-105">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg bg-background/50 ${format.color}`}>
                  <format.icon className="h-6 w-6" />
                </div>
                <div>
                  <CardTitle className="text-lg">{format.title}</CardTitle>
                </div>
              </div>
              <CardDescription>{format.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <ul className="space-y-2">
                {format.features.map((feature, index) => (
                  <li key={index} className="flex items-start gap-2 text-sm">
                    <CheckCircle2 className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                onClick={() => handleExport(format.id as 'csv' | 'pdf' | 'json')}
                disabled={exporting !== null}
                className="w-full transition-all duration-200 hover:scale-105"
                size="lg"
              >
                {exporting === format.id ? (
                  <>
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    Exporting...
                  </>
                ) : (
                  <>
                    <FileDown className="mr-2 h-5 w-5" />
                    Export {format.id.toUpperCase()}
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Additional information */}
      <Card className="backdrop-blur-sm bg-card/50 border-border/50">
        <CardHeader>
          <CardTitle>Export Information</CardTitle>
          <CardDescription>What's included in your exports</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Product Data</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Product titles and descriptions</li>
                <li>• SKUs and categories</li>
                <li>• Current and recommended prices</li>
                <li>• Stock quantities</li>
                <li>• Product status</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-semibold text-sm">Access Control</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Standard users: Export own products</li>
                <li>• Admins: Export all products</li>
                <li>• Guests: No export access</li>
                <li>• Secure data handling</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

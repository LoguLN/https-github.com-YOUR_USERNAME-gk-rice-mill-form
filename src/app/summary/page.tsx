"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formOptions } from "@/lib/form-options";
import type { RequirementFormValues } from "@/lib/schema";
import { GKLogo } from "@/components/logo";
import { Phone, Mail } from "lucide-react";

type StoredRequirementFormValues = Omit<RequirementFormValues, 'drawings'> & {
    drawings?: { name: string; size: number; type: string }[];
};


const getLabel = (options: { id: string; label: string }[], id: string) => {
  return options.find(opt => opt.id === id)?.label || id;
};

export default function SummaryPage() {
  const router = useRouter();
  const [summaryData, setSummaryData] = React.useState<StoredRequirementFormValues | null>(null);

  React.useEffect(() => {
    const data = sessionStorage.getItem("submissionData");
    if (data) {
      try {
        setSummaryData(JSON.parse(data));
      } catch (error) {
        console.error("Failed to parse submission data from sessionStorage", error);
        // Handle broken data, maybe redirect or show an error
        router.push('/');
      }
    }
  }, [router]);

  const renderValue = (key: keyof StoredRequirementFormValues, value: any) => {
    if (value instanceof Date) {
      return value.toLocaleDateString();
    }
    if (Array.isArray(value)) {
        if (key === 'drawings') {
            return value.map((f: any) => f.name).join(', ');
        }
       let options: { id: string; label: string; }[] = [];
       if (key === 'projectType') options = formOptions.projectType;
       if (key === 'components') options = formOptions.components;
       if (key === 'materialType') options = formOptions.materialType;
       if (key === 'thickness') options = formOptions.thickness;
       
       return value.map(id => getLabel(options, id)).join(', ');
    }
     if (key === 'batchType' || key === 'designResponsibility') {
        const options = key === 'batchType' ? formOptions.batchType : formOptions.designResponsibility;
        return getLabel(options, value);
    }
    if (typeof value === 'boolean') {
      return value ? 'Yes' : 'No';
    }
     if (key === 'hasDrawings' || key === 'installationRequired' || key === 'siteReady') {
        return value === 'yes' ? 'Yes / ஆம்' : 'No / இல்லை';
    }
    return value || 'N/A';
  };
  
  const formattedData: { [key: string]: { label: string, value: any } } = React.useMemo(() => {
    if (!summaryData) return {};
    return {
      customerName: { label: "Customer Name", value: summaryData.customerName },
      companyName: { label: "Company Name", value: summaryData.companyName },
      mobileNumber: { label: "Mobile Number", value: summaryData.mobileNumber },
      email: { label: "Email ID", value: summaryData.email },
      siteLocation: { label: "Site Location", value: summaryData.siteLocation },
      district: { label: "District", value: summaryData.district },
      state: { label: "State", value: summaryData.state },
      projectType: { label: "Project Type", value: renderValue('projectType', summaryData.projectType) },
      components: { label: "Components", value: renderValue('components', summaryData.components) },
      dailyCapacity: { label: "Daily Capacity", value: summaryData.dailyCapacity },
      hourlyCapacity: { label: "Hourly Capacity", value: summaryData.hourlyCapacity },
      batchType: { label: "Batch Type", value: renderValue('batchType', summaryData.batchType) },
      materialType: { label: "Material Type", value: renderValue('materialType', summaryData.materialType) },
      thickness: { label: "Thickness", value: renderValue('thickness', summaryData.thickness) },
      otherThickness: { label: "Other Thickness", value: summaryData.otherThickness },
      hasDrawings: { label: "Has Drawings", value: renderValue('hasDrawings', summaryData.hasDrawings) },
      drawings: { label: "Drawing Files", value: renderValue('drawings', summaryData.drawings) },
      designResponsibility: { label: "Design Responsibility", value: renderValue('designResponsibility', summaryData.designResponsibility) },
      expectedDeliveryDate: { label: "Expected Delivery Date", value: summaryData.expectedDeliveryDate ? new Date(summaryData.expectedDeliveryDate).toLocaleDateString() : 'N/A' },
      installationRequired: { label: "Installation Required", value: renderValue('installationRequired', summaryData.installationRequired) },
      siteReady: { label: "Site Ready", value: renderValue('siteReady', summaryData.siteReady) },
      specialInstructions: { label: "Special Instructions", value: summaryData.specialInstructions },
    };
  }, [summaryData]);

  const handleShareEmail = () => {
    const emailTo = "bdt3.gkicbe@gmail.com,marketing.gkindustries@gmail.com";
    const subject = `New Requirement Submission: ${summaryData?.companyName || summaryData?.customerName}`;
    const body = Object.entries(formattedData)
      .map(([key, { label, value }]) => {
        if (value && value !== 'N/A') {
          return `${label}: ${value}`;
        }
        return null;
      })
      .filter(Boolean)
      .join('\n');
    
    window.location.href = `mailto:${emailTo}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  if (!summaryData) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-background p-4">
        <p className="text-muted-foreground mb-4">Loading submission data...</p>
        <Button onClick={() => router.push("/")}>Go back to Form</Button>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen">
       <header className="border-b border-border/40 bg-card/50">
        <div className="max-w-5xl mx-auto p-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-4">
              <GKLogo className="h-16 w-auto" />
              <div>
                <h1 className="text-xl sm:text-2xl font-bold font-headline text-primary">
                  GK INDUSTRIES
                </h1>
                <p className="text-xs text-muted-foreground">
                  ALL SHEET METAL WORKS UNDER ONE ROOF
                </p>
              </div>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <a href="tel:+919843731711" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Phone className="h-4 w-4" />
                <span>+91 9843731711</span>
              </a>
              <a href="mailto:gkicbe5@gmail.com" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Mail className="h-4 w-4" />
                <span>gkicbe5@gmail.com</span>
              </a>
               <GKLogo className="h-12 w-auto hidden sm:block" />
            </div>
          </div>
        </div>
        <div className="bg-primary text-primary-foreground">
           <div className="max-w-5xl mx-auto p-2 text-center">
             <h2 className="text-lg sm:text-xl font-semibold">Requirement Submission Summary</h2>
           </div>
        </div>
      </header>

      <main className="py-8 sm:py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Thank You!</CardTitle>
              <CardDescription>
                Your submission has been received. Here is a summary of the details you provided.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[300px]">Field</TableHead>
                    <TableHead>Value</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {Object.entries(formattedData).map(([key, {label, value}]) => (
                    value && value !== 'N/A' && (
                        <TableRow key={key}>
                        <TableCell className="font-medium">{label}</TableCell>
                        <TableCell>{value}</TableCell>
                        </TableRow>
                    )
                  ))}
                </TableBody>
              </Table>
              <div className="mt-8 flex justify-end gap-4 flex-wrap">
                 <Button variant="outline" onClick={() => window.print()}>Print or Save as PDF</Button>
                 <Button variant="outline" onClick={handleShareEmail}>Share via Email</Button>
                <Button onClick={() => router.push("/")}>Submit Another Response</Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>

       <footer className="py-6 border-t mt-12">
        <div className="max-w-5xl mx-auto text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} GK Industries. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
}

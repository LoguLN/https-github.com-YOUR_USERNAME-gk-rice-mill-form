"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import type { RequirementFormValues } from "@/lib/schema";
import { RequirementFormSchema } from "@/lib/schema";
import { useToast } from "@/hooks/use-toast";
import { submitRequirement } from "@/app/actions";

import * as React from "react";
import {
  User,
  ClipboardList,
  Package,
  Gauge,
  Layers,
  FileText,
  Users,
  Truck,
  Gem,
  PenSquare,
  CheckCircle,
  Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group";
import { DatePicker } from "@/components/ui/date-picker";
import { formOptions } from "@/lib/form-options";

const SectionHeader = ({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description?: string;
}) => (
  <CardHeader>
    <div className="flex items-start gap-4">
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary">
        {icon}
      </div>
      <div>
        <CardTitle className="font-headline">{title}</CardTitle>
        {description && (
          <CardDescription>{description}</CardDescription>
        )}
      </div>
    </div>
  </CardHeader>
);

export function RequirementForm() {
  const { toast } = useToast();
  const [isPending, startTransition] = React.useTransition();

  const form = useForm<RequirementFormValues>({
    resolver: zodResolver(RequirementFormSchema),
    defaultValues: {
      projectType: [],
      components: [],
      materialType: [],
      thickness: [],
      surfaceFinish: [],
      qualityStandard: [],
      drawings: [],
      hasDrawings: "no",
      installationRequired: "no",
      siteReady: "no",
      designResponsibility: "customer",
      batchType: "manual",
    },
  });

  const watchHasDrawings = form.watch("hasDrawings");
  const watchThickness = form.watch("thickness");

  function onSubmit(data: RequirementFormValues) {
    startTransition(async () => {
      const result = await submitRequirement(data);
      if (result.success) {
        toast({
          title: "Success / வெற்றி",
          description:
            "Your requirement has been submitted successfully. / உங்கள் தேவை வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது.",
        });
        form.reset();
      } else {
        toast({
          variant: "destructive",
          title: "Error / பிழை",
          description: result.error || "Something went wrong. / ஏதோ தவறு நடந்துவிட்டது.",
        });
      }
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <Card>
          <SectionHeader icon={<User className="h-6 w-6" />} title="1. Customer Details / வாடிக்கையாளர் விவரங்கள்" />
          <CardContent className="grid sm:grid-cols-2 gap-6">
            <FormField control={form.control} name="customerName" render={({ field }) => (
                <FormItem>
                  <FormLabel>Customer Name / வாடிக்கையாளர் பெயர் *</FormLabel>
                  <FormControl><Input {...field} /></FormControl><FormMessage />
                </FormItem>
              )}
            />
            <FormField control={form.control} name="companyName" render={({ field }) => (
                <FormItem>
                  <FormLabel>Company Name / நிறுவனம்</FormLabel>
                  <FormControl><Input {...field} /></FormControl><FormMessage />
                </FormItem>
              )}
            />
            <FormField control={form.control} name="mobileNumber" render={({ field }) => (
                <FormItem>
                  <FormLabel>Mobile Number / கைபேசி எண் *</FormLabel>
                  <FormControl><Input {...field} /></FormControl><FormMessage />
                </FormItem>
              )}
            />
            <FormField control={form.control} name="email" render={({ field }) => (
                <FormItem>
                  <FormLabel>Email ID / மின்னஞ்சல்</FormLabel>
                  <FormControl><Input type="email" {...field} /></FormControl><FormMessage />
                </FormItem>
              )}
            />
            <FormField control={form.control} name="siteLocation" render={({ field }) => (
                <FormItem>
                  <FormLabel>Site Location / நிறுவல் இடம்</FormLabel>
                  <FormControl><Input {...field} /></FormControl><FormMessage />
                </FormItem>
              )}
            />
            <FormField control={form.control} name="district" render={({ field }) => (
                <FormItem>
                  <FormLabel>District / மாவட்டம்</FormLabel>
                  <FormControl><Input {...field} /></FormControl><FormMessage />
                </FormItem>
              )}
            />
            <FormField control={form.control} name="state" render={({ field }) => (
                <FormItem className="sm:col-span-2">
                  <FormLabel>State / மாநிலம்</FormLabel>
                  <FormControl><Input {...field} /></FormControl><FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <SectionHeader icon={<ClipboardList className="h-6 w-6" />} title="2. Project Type / திட்டத்தின் வகை" />
          <CardContent>
            <FormField control={form.control} name="projectType" render={() => (
                <FormItem className="space-y-3">
                  {formOptions.projectType.map((item) => (
                    <FormField key={item.id} control={form.control} name="projectType" render={({ field }) => {
                        return (
                          <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                            <FormControl>
                              <Checkbox checked={field.value?.includes(item.id)} onCheckedChange={(checked) => {
                                  return checked
                                    ? field.onChange([...field.value, item.id])
                                    : field.onChange(field.value?.filter((value) => value !== item.id));
                                }}
                              />
                            </FormControl>
                            <FormLabel className="font-normal">{item.label}</FormLabel>
                          </FormItem>
                        );
                      }}
                    />
                  ))}
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <Card>
          <SectionHeader icon={<Package className="h-6 w-6" />} title="3. Rice Mill Component Requirement / ரைஸ் மில் உபகரண தேவைகள்" />
          <CardContent>
            <FormField control={form.control} name="components" render={() => (
              <FormItem className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
                {formOptions.components.map((item) => (
                  <FormField key={item.id} control={form.control} name="components" render={({ field }) => (
                    <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                      <FormControl>
                        <Checkbox checked={field.value?.includes(item.id)} onCheckedChange={(checked) => (
                            checked
                              ? field.onChange([...field.value, item.id])
                              : field.onChange(field.value?.filter((value) => value !== item.id))
                          )}
                        />
                      </FormControl>
                      <FormLabel className="font-normal">{item.label}</FormLabel>
                    </FormItem>
                  )} />
                ))}
                <FormMessage />
              </FormItem>
            )} />
          </CardContent>
        </Card>

        <Card>
          <SectionHeader icon={<Gauge className="h-6 w-6" />} title="4. Capacity Details / திறன் விவரங்கள்" />
          <CardContent className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <FormField control={form.control} name="dailyCapacity" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Daily Capacity (TPD) / தினசரி திறன்</FormLabel>
                    <FormControl><Input {...field} placeholder="e.g., 50 TPD" /></FormControl><FormMessage />
                  </FormItem>
                )}
              />
              <FormField control={form.control} name="hourlyCapacity" render={({ field }) => (
                  <FormItem>
                    <FormLabel>Hourly Capacity / மணிநேர திறன்</FormLabel>
                    <FormControl><Input {...field} placeholder="e.g., 2 TPH" /></FormControl><FormMessage />
                  </FormItem>
                )}
              />
            </div>
             <FormField control={form.control} name="batchType" render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Batch Type / பேட்ச் வகை</FormLabel>
                  <FormControl>
                    <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col sm:flex-row gap-4">
                      {formOptions.batchType.map((item) => (
                        <FormItem key={item.id} className="flex items-center space-x-3 space-y-0">
                          <FormControl><RadioGroupItem value={item.id} /></FormControl>
                          <FormLabel className="font-normal">{item.label}</FormLabel>
                        </FormItem>
                      ))}
                    </RadioGroup>
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>
        
        <Card>
          <SectionHeader icon={<Layers className="h-6 w-6" />} title="5. Material Specification / மெட்டீரியல் விவரக்குறிப்பு" />
          <CardContent className="space-y-6">
            <FormField control={form.control} name="materialType" render={() => (
                <FormItem>
                  <FormLabel>Material Type / மெட்டீரியல் வகை</FormLabel>
                   <div className="grid sm:grid-cols-2 gap-x-6 gap-y-3 pt-2">
                    {formOptions.materialType.map((item) => (
                      <FormField key={item.id} control={form.control} name="materialType" render={({ field }) => (
                        <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                          <FormControl><Checkbox checked={field.value?.includes(item.id)} onCheckedChange={(checked) => checked ? field.onChange([...field.value, item.id]) : field.onChange(field.value?.filter((v) => v !== item.id))} /></FormControl>
                          <FormLabel className="font-normal">{item.label}</FormLabel>
                        </FormItem>
                      )} />
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField control={form.control} name="thickness" render={() => (
                <FormItem>
                  <FormLabel>Thickness Required / தேவைப்படும் தடிமன்</FormLabel>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-6 gap-y-3 pt-2">
                    {formOptions.thickness.map((item) => (
                      <FormField key={item.id} control={form.control} name="thickness" render={({ field }) => (
                        <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                          <FormControl><Checkbox checked={field.value?.includes(item.id)} onCheckedChange={(checked) => checked ? field.onChange([...field.value, item.id]) : field.onChange(field.value?.filter((v) => v !== item.id))} /></FormControl>
                          <FormLabel className="font-normal">{item.label}</FormLabel>
                        </FormItem>
                      )} />
                    ))}
                  </div>
                  {watchThickness?.includes("other") && (
                    <FormField control={form.control} name="otherThickness" render={({ field }) => (
                      <FormItem className="pt-2">
                        <FormControl><Input {...field} placeholder="Specify thickness / தடிமன் குறிப்பிடவும்" /></FormControl>
                        <FormMessage />
                      </FormItem>
                    )} />
                  )}
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>
        
        <Card>
          <SectionHeader icon={<FileText className="h-6 w-6" />} title="6. Sample Drawings / மாதிரி வரைபடங்கள்" />
          <CardContent className="space-y-4">
            <FormField control={form.control} name="hasDrawings" render={({ field }) => (
              <FormItem className="space-y-3">
                <FormLabel>Do you have sample drawings? / உங்களிடம் மாதிரி வரைபடங்கள் உள்ளதா?</FormLabel>
                <FormControl>
                  <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4">
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl><RadioGroupItem value="yes" /></FormControl>
                      <FormLabel className="font-normal">Yes / ஆம்</FormLabel>
                    </FormItem>
                    <FormItem className="flex items-center space-x-3 space-y-0">
                      <FormControl><RadioGroupItem value="no" /></FormControl>
                      <FormLabel className="font-normal">No / இல்லை</FormLabel>
                    </FormItem>
                  </RadioGroup>
                </FormControl>
              </FormItem>
            )} />
            {watchHasDrawings === "yes" && (
              <FormField control={form.control} name="drawings" render={({ field }) => (
                <FormItem>
                  <FormLabel>Upload Files / கோப்புகளைப் பதிவேற்றவும்</FormLabel>
                  <FormDescription>PDF, DWG, or Image files. Multiple files can be selected.</FormDescription>
                  <FormControl>
                    <Input type="file" multiple accept=".pdf,.dwg,.jpg,.jpeg,.png" onChange={(e) => field.onChange(e.target.files)} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )} />
            )}
          </CardContent>
        </Card>

        <Card>
          <SectionHeader icon={<Users className="h-6 w-6" />} title="7. Design Responsibility / வடிவமைப்பு பொறுப்பு" />
          <CardContent>
            <FormField control={form.control} name="designResponsibility" render={({ field }) => (
              <FormItem className="space-y-3">
                <FormLabel>Design Provided By: / வடிவமைப்பு வழங்கியது:</FormLabel>
                <FormControl>
                  <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex flex-col sm:flex-row gap-4">
                    {formOptions.designResponsibility.map((item) => (
                      <FormItem key={item.id} className="flex items-center space-x-3 space-y-0">
                        <FormControl><RadioGroupItem value={item.id} /></FormControl>
                        <FormLabel className="font-normal">{item.label}</FormLabel>
                      </FormItem>
                    ))}
                  </RadioGroup>
                </FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </CardContent>
        </Card>
        
        <Card>
          <SectionHeader icon={<Truck className="h-6 w-6" />} title="8. Delivery & Installation / டெலிவரி & நிறுவுதல்" />
          <CardContent className="grid sm:grid-cols-2 gap-6">
            <FormField control={form.control} name="expectedDeliveryDate" render={({ field }) => (
                <FormItem className="flex flex-col">
                  <FormLabel>Expected Delivery Date / எதிர்பார்க்கப்படும் டெலிவரி தேதி</FormLabel>
                  <DatePicker date={field.value} setDate={field.onChange} />
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField control={form.control} name="installationRequired" render={({ field }) => (
                <FormItem className="space-y-3">
                  <FormLabel>Installation Required? / நிறுவுதல் தேவையா?</FormLabel>
                  <FormControl>
                    <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4">
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl><RadioGroupItem value="yes" /></FormControl>
                        <FormLabel className="font-normal">Yes / ஆம்</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl><RadioGroupItem value="no" /></FormControl>
                        <FormLabel className="font-normal">No / இல்லை</FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                </FormItem>
              )}
            />
             <FormField control={form.control} name="siteReady" render={({ field }) => (
                <FormItem className="space-y-3 sm:col-span-2">
                  <FormLabel>Site Ready Status: / தளம் தயார் நிலை:</FormLabel>
                  <FormControl>
                    <RadioGroup onValueChange={field.onChange} defaultValue={field.value} className="flex gap-4">
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl><RadioGroupItem value="yes" /></FormControl>
                        <FormLabel className="font-normal">Yes, ready for installation / ஆம், நிறுவலுக்கு தயார்</FormLabel>
                      </FormItem>
                      <FormItem className="flex items-center space-x-3 space-y-0">
                        <FormControl><RadioGroupItem value="no" /></FormControl>
                        <FormLabel className="font-normal">No, work in progress / இல்லை, வேலை நடந்து கொண்டிருக்கிறது</FormLabel>
                      </FormItem>
                    </RadioGroup>
                  </FormControl>
                </FormItem>
              )}
            />
          </CardContent>
        </Card>
        
        <Card>
          <SectionHeader icon={<Gem className="h-6 w-6" />} title="9. Quality & Finish / தரம் & ஃபினிஷ்" />
          <CardContent className="grid sm:grid-cols-2 gap-6">
            <FormField control={form.control} name="surfaceFinish" render={() => (
                <FormItem>
                  <FormLabel>Surface Finish / மேற்பரப்பு ஃபினிஷ்</FormLabel>
                  <div className="space-y-3 pt-2">
                    {formOptions.surfaceFinish.map((item) => (
                      <FormField key={item.id} control={form.control} name="surfaceFinish" render={({ field }) => (
                        <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                          <FormControl><Checkbox checked={field.value?.includes(item.id)} onCheckedChange={(checked) => checked ? field.onChange([...field.value, item.id]) : field.onChange(field.value?.filter((v) => v !== item.id))} /></FormControl>
                          <FormLabel className="font-normal">{item.label}</FormLabel>
                        </FormItem>
                      )} />
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField control={form.control} name="qualityStandard" render={() => (
                <FormItem>
                  <FormLabel>Quality Standard / தர நிலை</FormLabel>
                  <div className="space-y-3 pt-2">
                    {formOptions.qualityStandard.map((item) => (
                      <FormField key={item.id} control={form.control} name="qualityStandard" render={({ field }) => (
                        <FormItem key={item.id} className="flex flex-row items-start space-x-3 space-y-0">
                          <FormControl><Checkbox checked={field.value?.includes(item.id)} onCheckedChange={(checked) => checked ? field.onChange([...field.value, item.id]) : field.onChange(field.value?.filter((v) => v !== item.id))} /></FormControl>
                          <FormLabel className="font-normal">{item.label}</FormLabel>
                        </FormItem>
                      )} />
                    ))}
                  </div>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
        </Card>
        
        <Card>
          <SectionHeader icon={<PenSquare className="h-6 w-6" />} title="10. Additional Requirements / கூடுதல் தேவைகள்" />
          <CardContent>
            <FormField control={form.control} name="specialInstructions" render={({ field }) => (
              <FormItem>
                <FormLabel>Special Instructions / சிறப்பு வழிமுறைகள்</FormLabel>
                <FormControl><Textarea placeholder="Enter any other requirements... / வேறு ஏதேனும் தேவைகள் இருந்தால் உள்ளிடவும்..." rows={5} {...field} /></FormControl>
                <FormMessage />
              </FormItem>
            )} />
          </CardContent>
        </Card>
        
        <Card>
          <SectionHeader icon={<CheckCircle className="h-6 w-6" />} title="11. Confirmation / உறுதிப்படுத்தல்" />
          <CardContent className="space-y-4">
             <FormField control={form.control} name="confirmDetails" render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                  <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>I confirm that the above details are correct / மேலே உள்ள விவரங்கள் சரியானவை என்பதை நான் உறுதிப்படுத்துகிறேன்</FormLabel>
                    <FormMessage />
                  </div>
                </FormItem>
              )}
            />
            <FormField control={form.control} name="agreeToQuote" render={({ field }) => (
                <FormItem className="flex flex-row items-start space-x-3 space-y-0">
                  <FormControl><Checkbox checked={field.value} onCheckedChange={field.onChange} /></FormControl>
                  <div className="space-y-1 leading-none">
                    <FormLabel>I agree to proceed with GK Industries for quotation / மேற்கோளுக்காக GK இண்டஸ்ட்ரீஸுடன் தொடர நான் ஒப்புக்கொள்கிறேன்</FormLabel>
                     <FormMessage />
                  </div>
                </FormItem>
              )}
            />
          </CardContent>
        </Card>

        <div className="flex justify-end">
          <Button type="submit" size="lg" disabled={isPending} className="bg-accent hover:bg-accent/90 text-accent-foreground">
             {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : null}
            Submit Requirement / தேவையை சமர்ப்பிக்கவும்
          </Button>
        </div>
      </form>
    </Form>
  );
}

"use server";

import { RequirementFormSchema, type RequirementFormValues } from "@/lib/schema";

export async function submitRequirement(data: RequirementFormValues): Promise<{ success: boolean; error?: string }> {
  const result = RequirementFormSchema.safeParse(data);

  if (!result.success) {
    // This should not happen if client-side validation is working
    console.error("Server-side validation failed:", result.error.flatten().fieldErrors);
    return { success: false, error: "Invalid data provided. Please check the form." };
  }

  // In a real application, you would handle file uploads to Firebase Storage here.
  // For this simulation, we'll just log the file names.
  const validatedData = result.data;
  
  const fileNames = validatedData.drawings ? Array.from(validatedData.drawings).map((file: any) => file.name) : [];

  const dataToSave = {
    ...validatedData,
    drawings: fileNames, // Replace FileList with an array of file names/URLs
    createdAt: new Date().toISOString(),
    requestId: `GK-${Date.now()}`,
  };
  
  console.log("Submitting requirement data:", JSON.stringify(dataToSave, null, 2));

  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  // Here you would save `dataToSave` to Firestore
  // e.g., await db.collection("requirements").add(dataToSave);

  // Simulate a random failure
  // if (Math.random() > 0.8) {
  //   return { success: false, error: "Failed to connect to the server. Please try again." };
  // }
  
  return { success: true };
}

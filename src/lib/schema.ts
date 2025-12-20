import { z } from 'zod';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB
const ACCEPTED_FILE_TYPES = ['.pdf', '.dwg', '.jpg', '.jpeg', '.png'];

const fileListSchema = z
  .custom<FileList>()
  .refine(files => files == null || files.length > 0, {
    message: 'At least one file is required if you have drawings.',
  })
  .refine(files => files == null || Array.from(files).every(file => file.size <= MAX_FILE_SIZE), {
    message: `Each file size should be less than 5MB.`,
  })
  .refine(
    files => files == null || Array.from(files).every(file => ACCEPTED_FILE_TYPES.some(type => file.name.endsWith(type))),
    'Only .pdf, .dwg, .jpg, .jpeg, .png formats are supported.'
  );


export const RequirementFormSchema = z.object({
  customerName: z.string({ required_error: "Customer name is required." }).min(1, "Customer name is required / வாடிக்கையாளர் பெயர் தேவை"),
  companyName: z.string().optional(),
  mobileNumber: z.string().min(10, "Must be a valid mobile number / சரியான கைபேசி எண்ணாக இருக்க வேண்டும்").regex(/^\+?[1-9]\d{1,14}$/, "Invalid mobile number format."),
  email: z.string().email("Invalid email address / தவறான மின்னஞ்சல் முகவரி").optional().or(z.literal('')),
  siteLocation: z.string().optional(),
  district: z.string().optional(),
  state: z.string().optional(),

  projectType: z.array(z.string()).nonempty({
    message: "At least one project type must be selected / குறைந்தது ஒரு திட்ட வகையையாவது தேர்ந்தெடுக்க வேண்டும்.",
  }),

  components: z.array(z.string()).optional(),

  dailyCapacity: z.string().optional(),
  hourlyCapacity: z.string().optional(),
  batchType: z.enum(['manual', 'semi-automatic', 'fully-automatic'], { required_error: "Please select a batch type." }),

  materialType: z.array(z.string()).optional(),
  thickness: z.array(z.string()).optional(),
  otherThickness: z.string().optional(),

  hasDrawings: z.enum(['yes', 'no']),
  drawings: z.any().optional(),

  designResponsibility: z.enum(['customer', 'gk-industries', 'both']),

  expectedDeliveryDate: z.date().optional(),
  installationRequired: z.enum(['yes', 'no']),
  siteReady: z.enum(['yes', 'no']),

  surfaceFinish: z.array(z.string()).optional(),
  qualityStandard: z.array(z.string()).optional(),

  specialInstructions: z.string().max(5000, "Instructions cannot exceed 5000 characters.").optional(),

  confirmDetails: z.literal(true, {
    errorMap: () => ({ message: 'You must confirm the details are correct / விவரங்கள் சரியானவை என்பதை நீங்கள் உறுதிப்படுத்த வேண்டும்' }),
  }),
  agreeToQuote: z.literal(true, {
    errorMap: () => ({ message: 'You must agree to proceed for quotation / மேற்கோளுக்கு தொடர நீங்கள் ஒப்புக்கொள்ள வேண்டும்' }),
  }),
}).refine(data => {
  if (data.thickness?.includes('other')) {
    return !!data.otherThickness && data.otherThickness.length > 0;
  }
  return true;
}, {
  message: "Please specify 'Other' thickness / 'மற்ற' தடிமன் குறிப்பிடவும்",
  path: ['otherThickness'],
}).refine(data => {
    if (data.hasDrawings === 'yes') {
        return data.drawings && data.drawings.length > 0;
    }
    return true;
}, {
    message: "Please upload at least one drawing file / குறைந்தபட்சம் ஒரு வரைபடக் கோப்பை பதிவேற்றவும்",
    path: ['drawings'],
});

export type RequirementFormValues = z.infer<typeof RequirementFormSchema>;

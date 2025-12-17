import { RequirementForm } from "@/components/requirement-form";
import { GKLogo } from "@/components/logo";
import { Phone, Mail } from "lucide-react";

export default function Home() {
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
             <h2 className="text-lg sm:text-xl font-semibold">Rice Mill Project Requirement Form</h2>
           </div>
        </div>
      </header>
      <main className="py-8 sm:py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <RequirementForm />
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

import { RequirementForm } from "@/components/requirement-form";
import { GKLogo } from "@/components/logo";

export default function Home() {
  return (
    <div className="bg-background min-h-screen">
      <header className="border-b border-border/40 bg-card/50 backdrop-blur-lg sticky top-0 z-10">
        <div className="max-w-5xl mx-auto flex justify-between items-center p-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold font-headline text-primary">
              Rice Mill Project Requirement Form
            </h1>
            <p className="text-sm text-muted-foreground">
              GK Industries – Rice Mill Department
            </p>
          </div>
          <GKLogo className="h-12 sm:h-14 w-auto" />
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

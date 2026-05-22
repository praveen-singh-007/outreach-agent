import { SignUp } from "@clerk/nextjs";

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen w-full items-center justify-center bg-dark-1 px-4">
      <div className="w-full max-w-[430px]">
        <div className="mb-8 text-center">
          <h1 className="text-5xl font-bold text-white">OutreachAI</h1>
          <p className="mt-3 text-base text-light-3">
            Create your account to get started
          </p>
        </div>

        <div className="flex justify-center">
          <SignUp
            appearance={{
              elements: {
                rootBox: "w-full",
                card: "w-full bg-dark-2 border border-dark-4 shadow-2xl rounded-xl",
                headerTitle: "text-white text-2xl",
                headerSubtitle: "text-light-3",
                socialButtonsBlockButton:
                  "bg-dark-3 border border-dark-4 text-light-1 hover:bg-dark-4 transition-colors",
                formButtonPrimary:
                  "bg-primary-500 hover:bg-primary-600 text-white w-full",
                footerActionText: "text-light-3",
                footerActionLink: "text-primary-500 hover:text-primary-400",
                formFieldLabel: "text-light-2",
                formFieldInput:
                  "bg-dark-3 border border-dark-4 text-white placeholder-light-4 focus:border-primary-500",
                dividerLine: "bg-dark-4",
                dividerText: "text-light-3",
              },
            }}
          />
        </div>
      </div>
    </div>
  );
}

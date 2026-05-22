export const metadata = {
  title: "Authentication",
  description: "Sign in or sign up to OutreachAI",
};

export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-dark-1">
      {children}
    </div>
  );
}

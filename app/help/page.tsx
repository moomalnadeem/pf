"use client";
import { useState } from "react";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, Shield, Info } from "lucide-react";

type FAQItemProps = {
  question: string;
  answer: string;
};

const FAQItem = ({ question, answer }: FAQItemProps) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b last:border-b-0 py-4">
      <button
        type="button"
        className="flex w-full items-center justify-between text-left cursor-pointer"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <h3 className="font-semibold text-lg">{question}</h3>
        <svg
          className={`w-6 h-6 transform transition-transform duration-200 ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M12 14l-4-4m0 0l4-4m-4 4h8"
          />
        </svg>
      </button>
      {isOpen && <p className="mt-2 text-gray-600">{answer}</p>}
    </div>
  );
};

const FAQ = () => {
  const faqData = [
    {
      question: "How can I request urgent help?",
      answer:
        "If you need urgent assistance, select 'Urgent' priority when posting a request. This will display your request first to nearby helpers. For true emergencies, always call local emergency services (911 in the US) first.",
    },
    {
      question: "How can I verify helpers?",
      answer:
        "View helper profiles to see their experience, specialties, and any reviews. You can contact them directly via phone number listed in their profile before accepting help.",
    },
    {
      question: "What types of requests can I post?",
      answer:
        "Common requests include: someone to talk to, hospital assistance, grocery help, and check-in visits. You can add specific details in the optional notes field.",
    },
    {
      question: "Is my personal information safe?",
      answer:
        "This is a demo platform. In production, all personal information would be encrypted and protected. Only verified helpers see your location and contact info.",
    },
    {
      question: "What if I'm not comfortable with a helper?",
      answer:
        "You can decline any request acceptance. Trust your instincts — if something doesn't feel right, don't proceed and try another helper.",
    },
    {
      question: "How do I cancel a request?",
      answer:
        "You can cancel an open request at any time from the requests page. Once a helper has accepted, contact them directly to reschedule or cancel.",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h2 className="text-center mb-4 text-2xl font-bold">FAQ - EdTech Platform</h2>
      {faqData.map((item, index) => (
        <FAQItem key={index} question={item.question} answer={item.answer} />
      ))}
    </div>
  );
};

export default function HelpPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 py-16 px-4">
        <div className="container mx-auto max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold text-text mb-8 text-center">Help & Safety</h1>

          <div className="space-y-6">
            <Card className="border-2 border-warning/30 bg-warning/5">
              <CardContent className="pt-6">
                <div className="flex gap-4">
                  <AlertTriangle className="w-8 h-8 text-warning flex-shrink-0" />
                  <div>
                    <h2 className="text-xl font-semibold text-text mb-3">Emergency guidance</h2>
                    <p className="text-muted-text leading-relaxed">
                      If someone is in immediate danger or needs urgent medical care, call <strong>112</strong> or contact local emergency services
                      right away.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-border">
              <CardContent className="pt-6">
                <div className="flex gap-4">
                  <Shield className="w-8 h-8 text-primary flex-shrink-0" />
                  <div>
                    <h2 className="text-xl font-semibold text-text mb-3">Respect and privacy</h2>
                    <p className="text-muted-text leading-relaxed">
                      Keep communication respectful. Avoid sharing sensitive personal information in notes.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-2 border-border">
              <CardContent className="pt-6">
                <div className="flex gap-4">
                  <Info className="w-8 h-8 text-primary flex-shrink-0" />
                  <div>
                    <h2 className="text-xl font-semibold text-text mb-3">Scope of this demo</h2>
                    <p className="text-muted-text leading-relaxed">
                      This is a prototype model for a school project. It does not process or store real data.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="mt-12">
            <FAQ />
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export { FAQ };

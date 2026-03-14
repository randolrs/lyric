"use client";

import { useState, useRef, useEffect } from "react";

type Step =
  | "surfaces"
  | "condition"
  | "lastCleaned"
  | "homeowner"
  | "timeline"
  | "size"
  | "budget"
  | "contact"
  | "complete";

interface IntakeData {
  surfaces: string[];
  condition: string;
  lastCleaned: string;
  homeowner: string;
  timeline: string;
  size: string;
  budget: string;
  firstName: string;
  phone: string;
  zip: string;
}

const STEPS: {
  id: Step;
  message: string;
  options?: string[];
  multiSelect?: boolean;
}[] = [
  {
    id: "surfaces",
    message:
      "Hey there! Let's get you a free pressure washing quote. What surfaces need cleaning?",
    options: [
      "Driveway",
      "Patio/Walkway",
      "Deck",
      "House Siding",
      "Fence",
      "Other",
    ],
    multiSelect: true,
  },
  {
    id: "condition",
    message: "Got it! How would you describe the current condition?",
    options: ["Just dirty", "Mold/algae", "Oil/grease", "Heavy buildup"],
  },
  {
    id: "lastCleaned",
    message: "When was the last time these surfaces were cleaned?",
    options: ["Never", "1-2 years ago", "3+ years ago", "Not sure"],
  },
  {
    id: "homeowner",
    message: "Quick question — are you the homeowner?",
    options: ["Yes", "No"],
  },
  {
    id: "timeline",
    message: "When would you like to get this done?",
    options: ["ASAP", "Within 2 weeks", "This month", "Flexible"],
  },
  {
    id: "size",
    message: "How large is the area that needs cleaning?",
    options: [
      "Small (under 200 sqft)",
      "Medium (200-500 sqft)",
      "Large (500+ sqft)",
      "Not sure",
    ],
  },
  {
    id: "budget",
    message: "Do you have a budget in mind?",
    options: ["Under $200", "$200-400", "$400+", "Just want an estimate"],
  },
  {
    id: "contact",
    message:
      "Almost done! Just need a few details so our local pro can reach out with your quote.",
  },
];

interface ChatMessage {
  type: "bot" | "user";
  text: string;
}

export default function IntakeChat({ onClose }: { onClose: () => void }) {
  const [stepIndex, setStepIndex] = useState(0);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { type: "bot", text: STEPS[0].message },
  ]);
  const [data, setData] = useState<IntakeData>({
    surfaces: [],
    condition: "",
    lastCleaned: "",
    homeowner: "",
    timeline: "",
    size: "",
    budget: "",
    firstName: "",
    phone: "",
    zip: "",
  });
  const [multiSelections, setMultiSelections] = useState<string[]>([]);
  const [contactForm, setContactForm] = useState({
    firstName: "",
    phone: "",
    zip: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, stepIndex]);

  const currentStep = STEPS[stepIndex];

  function advanceStep(userMessage: string, newData: Partial<IntakeData>) {
    const updatedData = { ...data, ...newData };
    setData(updatedData);

    const newMessages: ChatMessage[] = [
      ...messages,
      { type: "user", text: userMessage },
    ];

    const nextIndex = stepIndex + 1;

    // Renter graceful exit
    if (currentStep.id === "homeowner" && newData.homeowner === "No") {
      newMessages.push({
        type: "bot",
        text: "Thanks for your interest! Unfortunately we can only provide quotes to homeowners. You might want to chat with your landlord about getting this done — we'd be happy to help them!",
      });
      setMessages(newMessages);
      setStepIndex(-1);
      return;
    }

    if (nextIndex < STEPS.length) {
      newMessages.push({ type: "bot", text: STEPS[nextIndex].message });
      setMessages(newMessages);
      setStepIndex(nextIndex);
    }
  }

  function handleOptionClick(option: string) {
    if (!currentStep.options) return;

    if (currentStep.multiSelect) {
      setMultiSelections((prev) =>
        prev.includes(option)
          ? prev.filter((o) => o !== option)
          : [...prev, option]
      );
    } else {
      advanceStep(option, { [currentStep.id]: option });
    }
  }

  function handleMultiSelectConfirm() {
    if (multiSelections.length === 0) return;
    advanceStep(multiSelections.join(", "), {
      [currentStep.id]: multiSelections,
    });
    setMultiSelections([]);
  }

  async function handleContactSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!contactForm.firstName || !contactForm.phone || !contactForm.zip) {
      setError("Please fill in all fields.");
      return;
    }
    if (!/^\d{5}$/.test(contactForm.zip)) {
      setError("Please enter a valid 5-digit zip code.");
      return;
    }

    setSubmitting(true);
    setError("");

    const finalData = {
      ...data,
      ...contactForm,
    };

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(finalData),
      });

      if (!res.ok) throw new Error("Failed to submit");

      setData(finalData);
      const newMessages: ChatMessage[] = [
        ...messages,
        {
          type: "user",
          text: `${contactForm.firstName} — ${contactForm.phone} — ${contactForm.zip}`,
        },
        {
          type: "bot",
          text: `Thanks, ${contactForm.firstName}! 🎉 A local pressure washing pro will reach out within 24 hours with your free quote. Keep an eye on your phone!`,
        },
      ];
      setMessages(newMessages);
      setStepIndex(STEPS.length);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const isComplete = stepIndex === STEPS.length || stepIndex === -1;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-md sm:rounded-2xl rounded-t-2xl shadow-2xl flex flex-col max-h-[90vh] sm:max-h-[600px]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-full bg-green-700 flex items-center justify-center">
              <span className="text-white font-bold text-sm">CS</span>
            </div>
            <div>
              <p className="font-semibold text-sm text-gray-900">CleanSlate</p>
              <p className="text-xs text-green-600">
                Free quote — takes 2 min
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors p-1"
            aria-label="Close"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d="M15 5L5 15M5 5l10 10"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Messages */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto px-5 py-4 space-y-3">
          {messages.map((msg, i) => (
            <div
              key={i}
              className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                  msg.type === "user"
                    ? "bg-green-700 text-white rounded-br-md"
                    : "bg-gray-100 text-gray-800 rounded-bl-md"
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        {/* Input area */}
        {!isComplete && (
          <div className="border-t border-gray-100 px-5 py-4">
            {currentStep.options ? (
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  {currentStep.options.map((option) => (
                    <button
                      key={option}
                      onClick={() => handleOptionClick(option)}
                      className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        currentStep.multiSelect &&
                        multiSelections.includes(option)
                          ? "bg-green-700 text-white shadow-md"
                          : "bg-green-50 text-green-800 hover:bg-green-100 border border-green-200"
                      }`}
                    >
                      {currentStep.multiSelect &&
                        multiSelections.includes(option) &&
                        "✓ "}
                      {option}
                    </button>
                  ))}
                </div>
                {currentStep.multiSelect && multiSelections.length > 0 && (
                  <button
                    onClick={handleMultiSelectConfirm}
                    className="w-full py-2.5 bg-green-700 text-white rounded-full text-sm font-semibold hover:bg-green-800 transition-colors"
                  >
                    Continue ({multiSelections.length} selected)
                  </button>
                )}
              </div>
            ) : currentStep.id === "contact" ? (
              <form onSubmit={handleContactSubmit} className="space-y-3">
                <input
                  type="text"
                  placeholder="First name"
                  value={contactForm.firstName}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, firstName: e.target.value })
                  }
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <input
                  type="tel"
                  placeholder="Phone number"
                  value={contactForm.phone}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, phone: e.target.value })
                  }
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                <input
                  type="text"
                  placeholder="Zip code"
                  value={contactForm.zip}
                  onChange={(e) =>
                    setContactForm({ ...contactForm, zip: e.target.value })
                  }
                  maxLength={5}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
                {error && (
                  <p className="text-red-500 text-xs">{error}</p>
                )}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-2.5 bg-green-700 text-white rounded-full text-sm font-semibold hover:bg-green-800 transition-colors disabled:opacity-60"
                >
                  {submitting ? "Submitting..." : "Get My Free Quote"}
                </button>
              </form>
            ) : null}
          </div>
        )}

        {/* Done state */}
        {isComplete && stepIndex !== -1 && (
          <div className="border-t border-gray-100 px-5 py-4">
            <button
              onClick={onClose}
              className="w-full py-2.5 bg-green-700 text-white rounded-full text-sm font-semibold hover:bg-green-800 transition-colors"
            >
              Done
            </button>
          </div>
        )}
        {stepIndex === -1 && (
          <div className="border-t border-gray-100 px-5 py-4">
            <button
              onClick={onClose}
              className="w-full py-2.5 bg-gray-200 text-gray-700 rounded-full text-sm font-semibold hover:bg-gray-300 transition-colors"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

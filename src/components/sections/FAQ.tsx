import { useState } from 'react';
import SectionWrapper from '../ui/SectionWrapper';
import AccordionItem from '../ui/AccordionItem';

const faqs = [
  {
    question: 'How much time do I need to commit per week?',
    answer:
      'Most programs require 4-5 training sessions per week, each lasting 45-60 minutes. The Executive Longevity program includes flexible scheduling options designed around demanding professional calendars.',
  },
  {
    question: 'What equipment do I need?',
    answer:
      'Access to a standard commercial gym is recommended. At minimum, you\'ll need a barbell, dumbbells, a bench, and a cable machine. Travel modifications are included for hotel gym scenarios.',
  },
  {
    question: 'Can I follow this while traveling?',
    answer:
      'Yes. Every program includes travel-adapted protocols with bodyweight and minimal equipment alternatives. The Executive Longevity tier features dedicated travel workout modifications for any environment.',
  },
  {
    question: 'What if I\'m a complete beginner?',
    answer:
      'The Hypertrophy Blueprint is structured for all experience levels with a comprehensive onboarding phase. Every exercise includes video demonstrations, form cues, and progressive scaling options.',
  },
  {
    question: 'How are the programs delivered?',
    answer:
      'All programs are delivered through our digital platform with app access. You get exercise video demos, progress tracking dashboards, nutrition calculators, and direct messaging for check-ins.',
  },
  {
    question: 'What\'s the refund policy?',
    answer:
      'We offer a 14-day satisfaction guarantee. If the program isn\'t the right fit, we\'ll refund your investment in full. No questions, no friction. We stand behind the data.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <SectionWrapper id="faq" className="py-12 sm:py-16 lg:py-24">
      <div className="max-w-3xl mx-auto px-4 lg:px-6">
        <div className="text-center mb-12 lg:mb-16">
          <span className="inline-block mb-4 text-accent text-sm font-semibold uppercase tracking-widest">
            Intel & Logistics
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase tracking-tight text-zinc-50 mb-4">
            Questions Answered
          </h2>
          <p className="text-zinc-400">
            Everything you need to know before committing.
          </p>
        </div>

        <div className="bg-zinc-900/40 backdrop-blur-sm border border-white/[0.06] rounded-2xl px-6 lg:px-8 divide-zinc-800">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              question={faq.question}
              answer={faq.answer}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}

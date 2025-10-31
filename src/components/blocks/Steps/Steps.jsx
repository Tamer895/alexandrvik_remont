import React from "react";
import { FileText, PenTool, Wallet } from "lucide-react";

export default function StepsSection() {
  const steps = [
    {
      number: "1",
      icon: <FileText size={28} className="text-white" />,
      title: "Оставь заявку",
      text: <span>и пройди <span className="text-(--primary) font-bold">бесплатное</span> 5-дневное обучение на м. Дмитровская.</span>,
    },
    {
      number: "2",
      icon: <PenTool size={26} className="text-white" />,
      title: "Сдай экзамен",
      text: "и подпиши договор (ГПХ) — это займёт всего несколько минут.",
    },
    {
      number: "3",
      icon: <Wallet size={28} className="text-white" />,
      title: "Начни зарабатывать",
      text: "уже на следующий день после обучения!",
    },
  ];

  return (
    <section
      id="steps"
      className="relative w-full bg-gradient-to-b from-white to-gray-50 text-black py-24 px-6 sm:px-10 lg:px-[10%] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto text-center flex flex-col items-center gap-12">
        {/* Заголовок */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold uppercase">
          Стать мастером{" "}
          <span className="text-(--primary)">всего за 3 шага</span>
        </h2>

        {/* Линия пути */}
        <div className="relative w-full flex flex-col lg:flex-row justify-between items-center mt-12 gap-12 lg:gap-0">
          {steps.map((step, i) => (
            <div key={i} className="relative flex flex-col items-center text-center w-full lg:w-1/3">
              {/* Соединительная линия */}
              {i !== steps.length - 1 && (
                <div className="hidden lg:block absolute top-8 left-[60%] w-[80%] h-[3px] bg-gradient-to-r from-(--primary)/60 to-(--primary)/20 z-0"></div>
              )}

              {/* Номер и иконка */}
              <div className="relative z-10 w-20 h-20 rounded-full bg-(--primary) flex items-center justify-center shadow-lg mb-6 transition-transform duration-300 hover:scale-110">
                {step.icon}
              </div>

              {/* Заголовок и текст */}
              <h3 className="text-2xl font-bold mb-3 z-10">{step.title}</h3>
              <p className="text-gray-700 z-10 text-lg leading-relaxed max-w-xs">
                {step.text}
              </p>

              {/* Стильный номер под иконкой (в фоне) */}
              <span className="absolute text-[6rem] font-extrabold text-gray-200 select-none z-0 -bottom-6 lg:-bottom-10 opacity-60">
                {step.number}
              </span>
            </div>
          ))}
        </div>

        {/* CTA-кнопка */}
        <a
          href="#contacts"
          className="mt-16 bg-(--primary) text-white px-10 py-4 rounded-lg text-lg font-semibold hover:brightness-110 transition-all duration-300 shadow-md hover:shadow-lg"
        >
          Стать мастером
        </a>
      </div>
    </section>
  );
}

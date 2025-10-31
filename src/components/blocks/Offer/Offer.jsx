import React from "react";
import { Check } from "lucide-react";

export default function OfferSection() {
  const offers = [
    {
      title: "Высокий доход",
      text: <span>Средний заработок от <span className="text-(--primary) font-bold">150 000 ₽</span> в месяц. Лучшие мастера зарабатывают до 250 000 ₽.</span>,
    },
    {
      title: "Бесплатное обучение с нуля",
      text: "Полное 5-дневное обучение ремонту стиральных, посудомоечных и сушильных машин. Опыт не требуется!",
    },
    {
      title: "Ежедневные выплаты",
      text: "Получай деньги на карту в любой день после выполненного заказа.",
    },
    {
      title: "Понятные задачи",
      text: "Все заявки приходят в удобный чат. Твоя задача — диагностировать и чинить технику.",
    },
    {
      title: "Удобный график",
      text: "График 5/2 с выбором рабочего дня: 10 или 12 часов.",
    },
  ];

  return (
    <section
      id="offer"
      className="relative w-full bg-black text-white py-24 px-6 sm:px-10 lg:px-[10%] overflow-hidden"
    >
      {/* --- Декоративные элементы --- */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,255,255,0.08),transparent_60%)] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.08),transparent_70%)] pointer-events-none"></div>

      {/* --- Контейнер --- */}
      <div className="relative max-w-6xl mx-auto text-center flex flex-col items-center gap-12 z-10">
        {/* Заголовок */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold uppercase">
          Что мы{" "}
          <span className="text-(--primary)">предлагаем?</span>
        </h2>

        {/* Карточки предложений */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full mt-8">
          {offers.map((item, i) => (
            <div
              key={i}
              className="relative backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-8 text-left shadow-lg hover:shadow-(--primary)/30 transition-all duration-300 hover:-translate-y-1 group"
            >
              {/* Линия сбоку */}
              <div className="absolute top-0 left-0 w-1.5 h-full bg-(--primary) rounded-l-2xl opacity-0 group-hover:opacity-100 transition-all duration-300"></div>

              {/* Заголовок карточки */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-full bg-(--primary) flex items-center justify-center shrink-0 shadow-md">
                  <Check size={18} strokeWidth={3} className="text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-white">
                  {item.title}
                </h3>
              </div>

              {/* Текст карточки */}
              <p className="text-gray-300 text-lg leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>

        {/* CTA-кнопка */}
        <a
          href="#contacts"
          className="mt-12 bg-(--primary) text-white px-10 py-4 rounded-lg text-lg font-semibold hover:brightness-110 transition-all duration-300 shadow-lg hover:shadow-(--primary)/40"
        >
          Хочу работать с вами
        </a>
      </div>
    </section>
  );
}

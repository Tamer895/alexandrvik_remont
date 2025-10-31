import React, { useState, useEffect } from "react";
import { Phone, MapPin } from "lucide-react";
import photo from "../../../assets/cta/img.jpg"; // замени на своё изображение

export default function CTASection() {
  //   const [form, setForm] = useState({ name: "", phone: "" });
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");

  const [config, setConfig] = useState(null);

  useEffect(() => {
    fetch("/data/config.json")
      .then((res) => res.json())
      .then(setConfig)
      .catch(console.error);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const clientToken = config.token;

    try {
      const response = await fetch(config.api_route, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          auth: clientToken,
        },
        body: JSON.stringify({
          phone,
          message,
          source: "ReactApp",
        }),
      });

      if (!response.ok) {
        throw new Error("Ошибка отправки");
      }

      alert("Данные успешно отправлены. Спасибо за обращение!");
    } catch (error) {
      console.error("Ошибка:", error);
      alert("Не удалось отправить заявку. Попробуйте позже.");
    }
  };

  if (!config) return null;
  return (
    <section
      id="contacts"
      className="relative w-full bg-white text-black overflow-hidden flex flex-col lg:flex-row"
    >
      {/* Левая часть — контент */}
      <div className="w-full lg:w-1/2 py-20 px-6 sm:px-10 lg:px-[8%] flex flex-col justify-center items-start gap-8">
        {/* Заголовок */}
        <h2 className="text-4xl sm:text-5xl font-bold uppercase leading-tight">
          Готов <span className="text-(--primary)">изменить свою жизнь?</span>
        </h2>

        {/* Текст */}
        <p className="text-gray-700 text-lg leading-relaxed max-w-md">
          Места в группах обучения ограничены. Оставь контакты, чтобы наш
          менеджер рассказал тебе все детали и записал на ближайший поток.
        </p>

        {/* Форма */}
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-md bg-white border border-gray-200 rounded-none p-6 hover:shadow-md transition-all duration-300"
        >
          <div className="flex flex-col gap-5 mb-6">
            <input
              type="text"
              name="name"
              placeholder="Имя"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-lg focus:outline-none focus:border-(--primary) transition"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Номер телефона"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-lg focus:outline-none focus:border-(--primary) transition"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-(--primary) text-white py-4 rounded-lg text-lg font-semibold hover:brightness-110 transition-all duration-300"
          >
            Записаться на бесплатное обучение
          </button>
        </form>

        {/* Контактная информация */}
        <div className="mt-10 w-full max-w-md rounded-none p-6 flex flex-col gap-4">
          <h4 className="text-xl font-semibold text-black mb-2">
            Наши контакты
          </h4>

          <div className="flex items-center gap-3 text-gray-700">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-(--primary)/10">
              <Phone className="text-(--primary)" size={20} />
            </div>
            <div>
              <p className="font-medium">{config["phone_number"]}</p>
              <p className="text-sm text-gray-500">{config["working_time"]}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 text-gray-700">
            <div className="w-10 h-10 flex items-center justify-center rounded-full bg-(--primary)/10">
              <MapPin className="text-(--primary)" size={20} />
            </div>
            <div>
              <p className="font-medium">{config["address"]}</p>
              <p className="text-sm text-gray-500">
                {config["detailed_address"]}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Правая часть — изображение */}
      <div className="max-sm:hidden w-full lg:w-1/2 h-[400px] lg:h-auto">
        <img
          src={photo}
          alt="CTA"
          className="w-full h-full object-cover object-center"
        />
      </div>
    </section>
  );
}

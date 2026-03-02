import React from "react";

export default function StatsCards() {
  const cards = [
    {
      label: "Total Patients",
      value: 530,
      icon: "👤",
      bg: "bg-blue-50",
    },
    {
      label: "Pending Invoices",
      value: 12,
      icon: "🧾",
      bg: "bg-yellow-50",
    },
    {
      label: "Total Revenue",
      value: "$12,450",
      icon: "💰",
      bg: "bg-green-50",
    },
  ];

  return (
    <div className="grid grid-cols-3 gap-6">
      {cards.map((card, index) => (
        <div
          key={index}
          className="bg-white p-6 rounded-xl shadow-sm border flex flex-col transition hover:shadow-md"
        >
          {/* ICON BOX */}
          <div
            className={`${card.bg} w-12 h-12 flex items-center justify-center rounded-lg text-2xl`}
          >
            {card.icon}
          </div>

          {/* LABEL */}
          <h3 className="text-gray-600 text-sm mt-4">{card.label}</h3>

          {/* VALUE */}
          <p className="text-3xl font-bold mt-1">{card.value}</p>
        </div>
      ))}
    </div>
  );
}

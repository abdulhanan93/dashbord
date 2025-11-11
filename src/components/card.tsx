interface CardProps {
  title: string;
  value: string;
  growth: string;
}

export default function Card({ title, value, growth }: CardProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition">
      <h3 className="text-gray-500 text-sm mb-2">{title}</h3>
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-green-500 text-sm mt-1">{growth}</div>
    </div>
  );
}

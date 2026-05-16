type DashboardCardProps = {
  title: string;
  value: string;
};

const DashboardCard = ({
  title,
  value,
}: DashboardCardProps) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">

      <h3 className="text-gray-500 text-sm">
        {title}
      </h3>

      <p className="text-4xl font-bold text-blue-600 mt-3">
        {value}
      </p>

    </div>
  );
};

export default DashboardCard;
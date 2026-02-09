export const StatCard = ({ title, value }) => (
  <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow">
    <h3 className="text-sm text-gray-500 dark:text-gray-400">{title}</h3>
    <p className="text-2xl font-bold mt-2">{value}</p>
  </div>
)

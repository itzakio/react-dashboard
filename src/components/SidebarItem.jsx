export const SidebarItem = ({ icon, text }) => (
  <div className="flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700">
    <span className="text-lg">{icon}</span>
    <span>{text}</span>
  </div>
)

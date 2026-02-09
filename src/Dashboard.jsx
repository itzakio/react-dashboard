import { useState, useEffect } from "react"
import {
  FiHome,
  FiUsers,
  FiBarChart2,
  FiSettings,
  FiMoon,
  FiSun,
  FiMenu
} from "react-icons/fi"
import { SidebarItem } from "./components/SidebarItem"
import { StatCard } from "./components/StatCard"

const Dashboard = () => {
  const [darkMode, setDarkMode] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
    } else {
      document.documentElement.classList.remove("dark")
    }
  }, [darkMode])

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      
      {/* Sidebar */}
      <aside
        className={`fixed md:static z-20 w-64 bg-white dark:bg-gray-800 p-5 transform ${
          open ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 transition-transform`}
      >
        <h2 className="text-2xl font-bold mb-8">MyDashboard</h2>

        <nav className="space-y-4">
          <SidebarItem icon={<FiHome />} text="Dashboard" />
          <SidebarItem icon={<FiUsers />} text="Users" />
          <SidebarItem icon={<FiBarChart2 />} text="Analytics" />
          <SidebarItem icon={<FiSettings />} text="Settings" />
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 md:ml-64">
        
        {/* Header */}
        <header className="flex items-center justify-between p-4 bg-white dark:bg-gray-800 shadow">
          <button
            className="md:hidden text-2xl"
            onClick={() => setOpen(!open)}
          >
            <FiMenu />
          </button>

          <h1 className="text-xl font-semibold">Dashboard</h1>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-xl"
          >
            {darkMode ? <FiSun /> : <FiMoon />}
          </button>
        </header>

        {/* Content */}
        <main className="p-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Users" value="1,240" />
          <StatCard title="Revenue" value="$8,420" />
          <StatCard title="Orders" value="320" />
          <StatCard title="Growth" value="+12%" />
        </main>
      </div>
    </div>
  )
}

export default Dashboard

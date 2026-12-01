
const courses = [
  { name: "Database Systems", code: "BD101", time: "08:30 - 10:00", room: "Room A12", color: "bg-blue-100 text-blue-700" },
  { name: "Web Development", code: "WEB202", time: "10:15 - 11:45", room: "Room B04", color: "bg-purple-100 text-purple-700" },
  { name: "Probability", code: "PRO103", time: "13:00 - 14:30", room: "Room C08", color: "bg-amber-100 text-amber-700" },
];

const stats = [
  { title: "Total Courses", value: "06", detail: "This semester", icon: "📚", color: "bg-blue-50" },
  { title: "Total Absences", value: "03", detail: "Across all courses", icon: "📋", color: "bg-red-50" },
  { title: "Attendance Rate", value: "92%", detail: "Overall attendance", icon: "📈", color: "bg-green-50" },
  { title: "Upcoming Events", value: "04", detail: "Classes and exams", icon: "📅", color: "bg-purple-50" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100 text-gray-800 md:flex">

      {/* Sidebar */}
      <aside className="w-full bg-slate-900 p-6 text-white md:min-h-screen md:w-64 md:shrink-0">
        <h1 className="mb-10 text-2xl font-bold">
          Student<span className="text-blue-400">Manager</span>
        </h1>

        <p className="mb-4 text-xs uppercase tracking-widest text-gray-400">
          Main Menu
        </p>

        <nav className="space-y-2">
          <a href="#" className="block rounded-lg bg-blue-600 px-4 py-3 font-medium">
            🏠 Dashboard
          </a>
          <a href="#" className="block rounded-lg px-4 py-3 text-gray-300 hover:bg-slate-800">
            📅 My Calendar
          </a>
          <a href="#" className="block rounded-lg px-4 py-3 text-gray-300 hover:bg-slate-800">
            📚 My Courses
          </a>
          <a href="#" className="block rounded-lg px-4 py-3 text-gray-300 hover:bg-slate-800">
            📋 Absences
          </a>
          <a href="#" className="block rounded-lg px-4 py-3 text-gray-300 hover:bg-slate-800">
            ⚙️ Settings
          </a>
        </nav>

        <div className="mt-12 rounded-xl bg-slate-800 p-4">
          <p className="font-semibold">Student Account</p>
          <p className="mt-1 text-sm text-gray-400">Manage your academic life.</p>
        </div>
      </aside>

      {/* Main Content */}
      <section className="min-w-0 flex-1 p-5 md:p-8">

        {/* Header */}
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold md:text-3xl">Dashboard</h2>
            <p className="mt-1 text-sm text-gray-500">
              Welcome back! Here's your academic overview.
            </p>
          </div>

          <div className="rounded-xl bg-white px-4 py-3 shadow-sm">
            <p className="text-sm font-semibold">👤 Student</p>
            <p className="text-xs text-gray-500">Student Account</p>
          </div>
        </header>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.title} className="rounded-xl bg-white p-5 shadow-sm">
              <div className="flex items-center justify-between">
                <p className="text-sm text-gray-500">{stat.title}</p>
                <span className={`rounded-lg p-3 ${stat.color}`}>
                  {stat.icon}
                </span>
              </div>
              <h3 className="mt-4 text-3xl font-bold">{stat.value}</h3>
              <p className="mt-1 text-xs text-gray-400">{stat.detail}</p>
            </div>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

          {/* Schedule */}
          <div className="rounded-xl bg-white p-6 shadow-sm xl:col-span-2">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold">Today's Schedule</h3>
                <p className="text-sm text-gray-500">Your daily classes</p>
              </div>
              <span className="rounded-lg bg-blue-50 px-3 py-2 text-sm text-blue-600">
                Today
              </span>
            </div>

            <div className="space-y-4">
              {courses.map((course) => (
                <div key={course.code} className="flex flex-wrap items-center gap-4 rounded-xl border border-gray-100 p-4">
                  <div className={`rounded-lg p-3 text-sm font-bold ${course.color}`}>
                    {course.code}
                  </div>

                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold">{course.name}</h4>
                    <p className="mt-1 text-xs text-gray-500">
                      📍 {course.room}
                    </p>
                  </div>

                  <p className="text-sm font-medium text-gray-600">
                    {course.time}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Attendance */}
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h3 className="text-lg font-bold">Attendance Overview</h3>
            <p className="mt-1 text-sm text-gray-500">Your current attendance</p>

            <div className="my-8 flex justify-center">
              <div className="flex h-40 w-40 items-center justify-center rounded-full border-[12px] border-green-500">
                <div className="text-center">
                  <p className="text-3xl font-bold">92%</p>
                  <p className="text-xs text-gray-500">Attendance</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Present classes</span>
                <span className="font-semibold">46</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Absent classes</span>
                <span className="font-semibold text-red-500">03</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Total classes</span>
                <span className="font-semibold">49</span>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="mt-6 rounded-xl bg-white p-6 shadow-sm">
          <h3 className="mb-4 text-lg font-bold">Recent Activity</h3>

          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-100 py-4">
            <div>
              <p className="font-medium">Database Systems</p>
              <p className="text-sm text-gray-500">Absence recorded</p>
            </div>
            <span className="rounded-full bg-red-50 px-3 py-1 text-xs text-red-600">
              Absent
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 py-4">
            <div>
              <p className="font-medium">Web Development</p>
              <p className="text-sm text-gray-500">Attendance recorded</p>
            </div>
            <span className="rounded-full bg-green-50 px-3 py-1 text-xs text-green-600">
              Present
            </span>
          </div>
        </div>

        <footer className="mt-8 text-center text-xs text-gray-400">
          StudentManager © 2026 - Academic Management System
        </footer>

      </section>
    </main>
  );
}

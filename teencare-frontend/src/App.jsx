import { useState, useEffect } from 'react'

const API_BASE = 'http://localhost:3001/api'

function App() {
  const [parents, setParents] = useState([])
  const [students, setStudents] = useState([])
  const [classes, setClasses] = useState([])

  // STATE ĐIỀU HƯỚNG NAVBAR (Mặc định mở trang Thời Khóa Biểu)
  const [activeTab, setActiveTab] = useState('schedule')

  // Form States
  const [parentForm, setParentForm] = useState({ name: '', phone: '', email: '' })
  const [studentForm, setStudentForm] = useState({ name: '', dob: '', gender: 'Nam', current_grade: '', parent_id: '' })
  const [regForm, setRegForm] = useState({ student_id: '', class_id: '' })

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const classRes = await fetch(`${API_BASE}/classes`)
      const classData = await classRes.json()
      setClasses(classData)
    } catch (error) {
      console.error("Lỗi fetch data:", error)
    }
  }

  // --- HANDLERS ---
  const handleCreateParent = async (e) => {
    e.preventDefault()
    const res = await fetch(`${API_BASE}/parents`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(parentForm)
    })
    if (res.ok) { alert('Tạo Phụ Huynh Thành Công!'); setParentForm({ name: '', phone: '', email: '' }) }
  }

  const handleCreateStudent = async (e) => {
    e.preventDefault()
    const res = await fetch(`${API_BASE}/students`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(studentForm)
    })
    if (res.ok) { alert('Tạo Học Sinh Thành Công!'); setStudentForm({ name: '', dob: '', gender: 'Nam', current_grade: '', parent_id: '' }) }
  }

  const handleRegister = async (e) => {
    e.preventDefault()
    const res = await fetch(`${API_BASE}/classes/${regForm.class_id}/register`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ student_id: regForm.student_id })
    })
    const data = await res.json()
    if (res.ok) alert('Đăng ký lớp thành công!')
    else alert('Lỗi: ' + data.error)
  }

  const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

  return (
    <div className="min-h-screen bg-gray-50 font-sans w-full">

      {/* 🚀 NAVIGATION BAR CỰC XỊN XÒ */}
      <nav className="bg-blue-600 text-white p-4 shadow-md w-full">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <h1 className="text-2xl font-bold tracking-wider">🎓 TeenCare LMS</h1>
          <div className="flex gap-2 bg-blue-700 p-1 rounded-lg">
            <button
              onClick={() => setActiveTab('users')}
              className={`px-4 py-2 rounded font-semibold transition-all ${activeTab === 'users' ? 'bg-white text-blue-700 shadow' : 'hover:bg-blue-500'}`}>
              👥 Quản lý Học viên
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`px-4 py-2 rounded font-semibold transition-all ${activeTab === 'register' ? 'bg-white text-blue-700 shadow' : 'hover:bg-blue-500'}`}>
              📝 Đăng ký Lớp
            </button>
            <button
              onClick={() => setActiveTab('schedule')}
              className={`px-4 py-2 rounded font-semibold transition-all ${activeTab === 'schedule' ? 'bg-white text-blue-700 shadow' : 'hover:bg-blue-500'}`}>
              📅 Thời Khóa Biểu
            </button>
          </div>
        </div>
      </nav>

      {/* 🚀 MAIN CONTENT (THAY ĐỔI THEO TAB) */}
      <div className="max-w-7xl mx-auto p-6 mt-4">

        {/* ================= TRANG 1: QUẢN LÝ HỌC VIÊN ================= */}
        {activeTab === 'users' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold mb-4 text-gray-800 border-l-4 border-blue-500 pl-3">Tạo Phụ Huynh Mới</h2>
              <form onSubmit={handleCreateParent} className="flex flex-col gap-4">
                <input className="border p-3 rounded focus:ring-2 focus:ring-blue-300 outline-none" placeholder="Tên phụ huynh" required value={parentForm.name} onChange={e => setParentForm({ ...parentForm, name: e.target.value })} />
                <input className="border p-3 rounded focus:ring-2 focus:ring-blue-300 outline-none" placeholder="Số điện thoại" required value={parentForm.phone} onChange={e => setParentForm({ ...parentForm, phone: e.target.value })} />
                <input className="border p-3 rounded focus:ring-2 focus:ring-blue-300 outline-none" placeholder="Email" type="email" value={parentForm.email} onChange={e => setParentForm({ ...parentForm, email: e.target.value })} />
                <button className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 font-bold transition-colors">Lưu Phụ Huynh</button>
              </form>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold mb-4 text-gray-800 border-l-4 border-green-500 pl-3">Tạo Học Sinh Mới</h2>
              <form onSubmit={handleCreateStudent} className="flex flex-col gap-4">
                <input className="border p-3 rounded focus:ring-2 focus:ring-green-300 outline-none" placeholder="Tên học sinh" required value={studentForm.name} onChange={e => setStudentForm({ ...studentForm, name: e.target.value })} />
                <input className="border p-3 rounded focus:ring-2 focus:ring-green-300 outline-none" type="date" required value={studentForm.dob} onChange={e => setStudentForm({ ...studentForm, dob: e.target.value })} />
                <input className="border p-3 rounded focus:ring-2 focus:ring-green-300 outline-none" placeholder="Lớp hiện tại (vd: Lớp 10)" required value={studentForm.current_grade} onChange={e => setStudentForm({ ...studentForm, current_grade: e.target.value })} />
                <input className="border p-3 rounded focus:ring-2 focus:ring-green-300 outline-none" placeholder="ID Phụ huynh (vd: 1)" required type="number" value={studentForm.parent_id} onChange={e => setStudentForm({ ...studentForm, parent_id: e.target.value })} />
                <button className="bg-green-600 text-white p-3 rounded-lg hover:bg-green-700 font-bold transition-colors">Lưu Học Sinh</button>
              </form>
            </div>
          </div>
        )}

        {/* ================= TRANG 2: ĐĂNG KÝ LỚP ================= */}
        {activeTab === 'register' && (
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 max-w-2xl mx-auto animate-fade-in">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 text-center">Đăng Ký Học Sinh Vào Lớp</h2>
            <form onSubmit={handleRegister} className="flex flex-col gap-5">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">ID Học Sinh</label>
                <input className="border p-3 rounded w-full focus:ring-2 focus:ring-purple-300 outline-none" placeholder="Ví dụ: 1" required type="number" onChange={e => setRegForm({ ...regForm, student_id: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-1">ID Lớp Học</label>
                <input className="border p-3 rounded w-full focus:ring-2 focus:ring-purple-300 outline-none" placeholder="Ví dụ: 1" required type="number" onChange={e => setRegForm({ ...regForm, class_id: e.target.value })} />
              </div>
              <button className="bg-purple-600 text-white p-4 rounded-lg hover:bg-purple-700 font-bold text-lg mt-2 transition-colors shadow-md">Thực Hiện Đăng Ký</button>
            </form>
          </div>
        )}

        {/* ================= TRANG 3: THỜI KHÓA BIỂU ================= */}
        {activeTab === 'schedule' && (
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 animate-fade-in w-full">
            <h2 className="text-xl font-bold mb-6 text-gray-800 border-l-4 border-orange-500 pl-3">Lịch Học Hàng Tuần</h2>
            <div className="overflow-x-auto">
              <div className="grid grid-cols-7 gap-3 min-w-[1000px]">
                {daysOfWeek.map(day => (
                  <div key={day} className="border rounded-lg bg-gray-50 flex flex-col overflow-hidden shadow-sm">
                    <div className="bg-gray-800 text-white text-center font-bold py-3 uppercase text-sm tracking-wider">{day}</div>
                    <div className="p-3 flex flex-col gap-3 min-h-[200px]">
                      {classes.filter(c => c.day_of_week === day).map(cls => (
                        <div key={cls.id} className="bg-white p-3 rounded border-l-4 border-blue-500 shadow-sm hover:shadow-md transition-shadow">
                          <p className="font-bold text-blue-900 text-sm mb-1">[{cls.id}] {cls.name}</p>
                          <p className="text-xs text-gray-600">🕒 {cls.time_slot}</p>
                          <p className="text-xs text-gray-600">👨‍🏫 {cls.teacher_name}</p>
                          <p className="text-xs text-gray-500 mt-2 font-semibold">Sĩ số max: {cls.max_students}</p>
                        </div>
                      ))}
                      {classes.filter(c => c.day_of_week === day).length === 0 && (
                        <p className="text-center text-gray-400 text-xs mt-4 italic">Trống lịch</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default App
import { useState } from "react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid
} from "recharts";
// react-icons
import { HiOutlineHome, HiOutlineUsers } from "react-icons/hi2";
import { BsChatText, BsBell, BsChevronUp, BsChevronDown, BsCamera, BsArrowUpRight, BsArrowUp } from "react-icons/bs";
import { FiSearch, FiCalendar } from "react-icons/fi";
import { AiOutlineUser } from "react-icons/ai";
import logo from "../assets/Logo.png";
import { IoBed } from "react-icons/io5";
import { PiCalendarXFill } from "react-icons/pi";
import { TbHomeDollar } from "react-icons/tb";
import { MdSell } from "react-icons/md";
import { TbLayoutDashboardFilled } from "react-icons/tb";
import { BsHousesFill } from "react-icons/bs";
import { AiFillFileExclamation } from "react-icons/ai";
import { MdPayments } from "react-icons/md";
import { FaUsers } from "react-icons/fa";
import { FaMoneyBill } from "react-icons/fa";
import { PiHouseFill } from "react-icons/pi";
import { HiMiniUsers } from "react-icons/hi2";

const revenueData = [
  { month: "Jul 2024", PG: 20000, Rental: 50000, Buying: 30000 },
  { month: "Aug 2024", PG: 25000, Rental: 60000, Buying: 40000 },
  { month: "Sep 2024", PG: 30000, Rental: 55000, Buying: 35000 },
  { month: "Oct 2024", PG: 28000, Rental: 65000, Buying: 50000 },
  { month: "Nov 2024", PG: 35000, Rental: 70000, Buying: 60000 },
  { month: "Dec 2024", PG: 40000, Rental: 80000, Buying: 75000 },
];

const tabData = {
  PG: { listings: 15, booked: 10, approvals: "04", dues: "₹8,000" },
  Rental: { listings: 22, booked: 14, approvals: "06", dues: "₹12,000" },
  Buying: { listings: 8, booked: 5, approvals: "02", dues: "₹45,000" },
};

const reminders = [
  { amount: "₹15,000", desc: "overdue from Alen for \"3BHK Flat in Kochi\"", type: "send" },
  { amount: "expires in 3 days", desc: "\"2BHK Villa in Goa\"", type: "view" },
  { amount: "₹15,000", desc: "overdue from Alen for \"3BHK Flat in Kochi\"", type: "send" },
  { amount: "expires in 3 days", desc: "\"2BHK Villa in Goa\"", type: "view" },
];

const activities = [
  { type: "Payment Received", detail: "from Jane Smith", amount: "₹10,000", isAvatar: true },
  { type: "New Booking", detail: "3BHK Villa in Delhi booked for ₹20,000", amount: null, isAvatar: false },
  { type: "New Booking", detail: "3BHK Villa in Delhi booked for ₹20,000", amount: null, isAvatar: false },
  { type: "Payment Received", detail: "from Jane Smith", amount: "₹10,000", isAvatar: true },
  { type: "New Booking", detail: "3BHK Villa in Delhi booked for ₹20,000", amount: null, isAvatar: false },
  { type: "New Booking", detail: "3BHK Villa in Delhi booked for ₹20,000", amount: null, isAvatar: false },
];

const navItems = [
  { icon: TbLayoutDashboardFilled, label: "Dashboard", active: true },
  { icon: BsHousesFill, label: "Properties" },
  { icon: MdPayments, label: "Payments" },
  { icon: FaUsers, label: "Users" },
  { icon: AiFillFileExclamation, label: "Reports" },
];

const statCards = [
  { label: "PAYING GUEST", value: "₹30K", change: "+0.9%", up: true, Icon: IoBed },
  { label: "RENTAL", value: "₹25K", change: "+0.9%", up: true, Icon: TbHomeDollar },
  { label: "BUYING", value: "₹20L", change: "-0.9%", up: false, Icon: MdSell },
  { label: "PENDING", value: "₹15K", change: null, Icon: PiCalendarXFill },
];

export default function Admin() {
  const [activeTab, setActiveTab] = useState("PG");
  const tab = tabData[activeTab];
  const [reportChecks, setReportChecks] = useState({ buying: false, pg: false, rental: false });

  const toggleCheck = (key) =>
    setReportChecks((p) => ({ ...p, [key]: !p[key] }));

  return (
    <div className="flex h-screen bg-[#f5f8f8] font-sans text-sm overflow-hidden">
      {/* Sidebar */}
      <aside className="w-[200px] bg-white flex flex-col shadow-sm shrink-0">
        <div className="px-6 py-6 border-b border-gray-50 flex flex-col items-center justify-center">
          <img src={logo} alt="Pokak Logo" className="w-[120px]" />
        </div>
        <nav className="flex-1 py-6 space-y-1.5 px-4">
          {navItems.map(({ icon: Icon, label, active }) => (
            <div
              key={label}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all ${
                active
                  ? "bg-[#e6f7f5] text-[#1fb2a6] font-bold"
                  : "text-gray-400 font-semibold hover:bg-gray-50 hover:text-gray-600"
              }`}
            >
              <Icon size={18} className={active ? "stroke-1" : ""} />
              <span className="text-[13px]">{label}</span>
            </div>
          ))}
        </nav>
      </aside>

      {/* Main Container */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Header */}
        <header className="bg-white px-8 py-4 flex items-center justify-between shadow-[0_1px_2px_rgba(0,0,0,0.02)] z-10">
          <div className="flex-1 max-w-[400px]">
            <div className="flex items-center bg-[#f5f8f8] rounded-full px-4 py-2">
              <input 
                className="bg-transparent outline-none text-[13px] text-gray-600 w-full placeholder-gray-400 font-medium" 
                placeholder="Search" 
              />
              <FiSearch size={16} className="text-[#11A6A1]" />
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-[#e6f7f5] flex items-center justify-center cursor-pointer text-[#1fb2a6] hover:bg-[#d5f1ed] transition-colors">
                <BsChatText size={16} className="stroke-[0.5]" />
              </div>
              <div className="w-9 h-9 rounded-xl bg-[#e6f7f5] flex items-center justify-center cursor-pointer text-[#1fb2a6] hover:bg-[#d5f1ed] transition-colors">
                <BsBell size={16} className="stroke-[0.5]" />
              </div>
            </div>
            <div className="flex items-center gap-3 pl-4 border-l border-gray-100">
              <span className="text-[13px] font-bold text-gray-800 tracking-tight">Alen John</span>
              <img 
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80" 
                alt="Profile" 
                className="w-9 h-9 rounded-full object-cover border border-gray-200"
              />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-6 scrollbar-hide">
          <div className="max-w-[1240px] mx-auto space-y-4">
            
            {/* Row 1: Revenue & Stats */}
            <div className="flex gap-4">
              {/* Total Revenue */}
              <div className="bg-white rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] flex-[0.32] flex flex-col justify-between relative overflow-hidden h-[120px]">
                <div className="absolute top-0 right-0 bg-[#8DD4D2] text-[#0f3d38] px-4 py-1.5 rounded-bl-2xl flex items-center gap-1.5 text-[10px] font-semibold cursor-pointer">
                  <FiCalendar size={11} className="stroke-1" />
                  Last 30 days <BsChevronDown size={12} className="stroke-1" />
                </div>
                <div className="flex items-start justify-between mb-2">
                  <div className="text-[11px] font-semibold text-gray-400 tracking-wider">TOTAL REVENUE</div>
                </div>
                <div className="flex items-end justify-between mt-auto">
                  <div className="text-[34px] font-bold text-[#11A6A1] leading-none tracking-tight">₹1,00,000</div>
                  <div className="flex flex-col items-end pb-1">
                    <div className="flex items-center text-[#22c55e] text-[11px] font-semibold gap-0.5">
                      1.10% <BsChevronUp size={12} className="stroke-1" />
                    </div>
                    <div className="text-[10px] font-semibold text-gray-400">Growth</div>
                  </div>
                </div>
              </div>

              {/* 4 Stat Cards */}
              <div className="flex-[0.68] grid grid-cols-4 gap-4">
                {statCards.map(({ label, value, change, up, Icon }, i) => (
                  <div key={i} className="bg-white rounded-2xl p-4 shadow-[0_2px_10px_rgba(0,0,0,0.02)] flex flex-col justify-between h-[120px]">
                    <div className="flex justify-between items-start">
                      <Icon size={18} className="text-gray-400" />
                      <BsArrowUpRight size={18} className="text-gray-800 stroke-[0.5]" />
                    </div>
                    <div>
                      <div className="text-[10px] font-bold text-gray-400 mb-1">{label}</div>
                      <div className="flex items-center justify-between">
                        <div className="font-extrabold text-gray-800 text-lg leading-none">{value}</div>
                        {change && (
                          <div className={`text-[11px] font-bold flex items-center ${up ? "text-[#22c55e]" : "text-orange-400"}`}>
                            {up ? <BsChevronUp size={12} className="stroke-1" /> : <BsChevronDown size={12} className="stroke-1" />}
                            {change}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Row 2: Charts & Tabs */}
            <div className="grid grid-cols-12 gap-4">
              {/* Revenue Insights */}
              <div className="col-span-6 bg-white rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                <div className="flex justify-between items-center mb-6">
                  <div className="text-[15px] font-extrabold text-gray-800">Revenue Insights</div>
                  <div className="flex gap-4">
                    <span className="text-[10px] font-bold text-gray-500 flex items-center gap-1.5 uppercase">
                      <span className="w-3.5 h-1.5 rounded-full bg-[#81e6d9]" /> PG
                    </span>
                    <span className="text-[10px] font-bold text-gray-500 flex items-center gap-1.5 uppercase">
                      <span className="w-3.5 h-1.5 rounded-full bg-[#4fd1c5]" /> RENTAL
                    </span>
                    <span className="text-[10px] font-bold text-gray-500 flex items-center gap-1.5 uppercase">
                      <span className="w-3.5 h-1.5 rounded-full bg-[#3182ce]" /> BUYING
                    </span>
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={210}>
                  <BarChart data={revenueData} barSize={28} margin={{ top: 0, right: 0, left: 10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                    <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#9ca3af", fontWeight: 600 }} axisLine={false} tickLine={false} dy={10} />
                    <YAxis tick={{ fontSize: 10, fill: "#9ca3af", fontWeight: 600 }} axisLine={false} tickLine={false} domain={[0, 200000]} ticks={[0, 50000, 100000, 150000, 200000]} />
                    <Tooltip cursor={{ fill: "transparent" }} />
                    <Bar dataKey="PG" stackId="a" fill="#81e6d9" />
                    <Bar dataKey="Rental" stackId="a" fill="#4fd1c5" />
                    <Bar dataKey="Buying" stackId="a" fill="#3182ce" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>

              {/* Tabs */}
              <div className="col-span-3 bg-white rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] flex flex-col">
                <div className="flex gap-2 mb-6 justify-between">
                  {["PG", "RENTAL", "BUYING"].map((t) => (
                    <button
                      key={t}
                      onClick={() => setActiveTab(t === "RENTAL" ? "Rental" : t === "BUYING" ? "Buying" : "PG")}
                      className={`flex-1 text-[11px] font-semibold px-3 py-2 rounded-lg border transition-all ${
                        activeTab.toUpperCase() === t
                          ? "bg-[#bdf0ea] border-[#bdf0ea] text-gray-900"
                          : "bg-white border-gray-200 text-gray-400"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
                <div className="space-y-4 flex-1">
                  {[
                    ["Active Listings", tab.listings],
                    ["Booked Properties", tab.booked],
                    ["Payment Approvals", tab.approvals],
                    ["Monthly Dues", tab.dues],
                  ].map(([label, val], idx) => (
                    <div key={label} className={`flex justify-between items-center ${idx !== 3 ? 'pb-3 border-b border-gray-50' : ''}`}>
                      <span className="text-[13px] text-gray-600 font-medium">{label}</span>
                      <span className="font-extrabold text-gray-800 text-[14px]">{val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* New Registrations */}
              <div className="col-span-3 bg-white rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-[14px] font-extrabold text-gray-800 mb-2">
                    <HiOutlineUsers size={16} className="text-[#11A6A1]" />
                    New Registrations
                  </div>
                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-[22px] font-extrabold text-gray-900">10</span>
                    <span className="text-[#22c55e] text-[11px] font-bold flex items-center leading-none">
                      <BsArrowUp size={12} className="stroke-1" /> +1.1% 
                      <span className="text-gray-400 font-bold ml-1">This Month</span>
                    </span>
                  </div>
                  
                  <div className="bg-[#11A6A112] rounded-xl p-3 flex justify-between items-center mb-4">
                    <span className="text-[12px] font-bold text-gray-700">Total Active Users</span>
                    <span className="text-[16px] font-black text-gray-900">50</span>
                  </div>

                  <div className="grid grid-cols-3 text-center mb-6 mt-4">
                    <div className="flex flex-col items-center">
                      <div className="text-[10px] text-gray-500 font-bold mb-0.5">Buyers</div>
                      <div className="text-[13px] font-black text-gray-800">05</div>
                    </div>
                    <div className="flex flex-col items-center border-x border-gray-100">
                      <div className="text-[10px] text-gray-500 font-bold mb-0.5">Rentals</div>
                      <div className="text-[13px] font-black text-gray-800">15</div>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="text-[10px] text-gray-500 font-bold mb-0.5">PG</div>
                      <div className="text-[13px] font-black text-gray-800">30</div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center mt-auto">
                  <button className="px-[68px] bg-[#11A6A1] text-white text-[12px] font-semibold rounded-lg py-2 hover:bg-[#0f8b86] transition-colors shadow-sm">
                    View All
                  </button>
                </div>
              </div>
            </div>

            {/* Row 3 */}
            <div className="grid grid-cols-12 gap-4 pb-12">
              {/* Generate Report */}
              <div className="col-span-3 bg-white rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                <div className="text-[15px] font-extrabold text-gray-800 mb-6">Generate Report</div>
                
                <div className="space-y-5 mb-8">
                  {/* Revenue by category */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center text-gray-600">
                          <FaMoneyBill size={16} />
                        </div>
                        <span className="text-[12px] font-semibold text-gray-700">REVENUE BY CATEGORY</span>
                      </div>
                    </div>
                    <div className="pl-11 space-y-3 mt-4">
                      {[["buying", "Buying"], ["pg", "Paying Guest"], ["rental", "Rental"]].map(([k, label]) => (
                        <div key={k} className="flex items-center justify-between">
                          <span className="text-[12px] text-gray-600 font-medium">{label}</span>
                          <div 
                            className={`w-4 h-4 rounded-[4px] border ${reportChecks[k] ? 'bg-[#11A6A1] border-[#11A6A1]' : 'border-gray-300'} cursor-pointer transition-colors`}
                            onClick={() => toggleCheck(k)}
                          ></div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Property Details */}
                  <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center text-gray-600">
                        <PiHouseFill size={16} />
                      </div>
                      <span className="text-[12px] font-semibold text-gray-700">PROPERTY DETAILS</span>
                    </div>
                  </div>

                  {/* User Details */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center text-gray-600">
                        <HiMiniUsers size={16} />
                      </div>
                      <span className="text-[12px] font-semibold text-gray-700">USER DETAILS</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-6">
                  <button className="w-full border shadow-sm border-[#11A6A1] text-[#11A6A1] text-[13px] font-bold rounded-xl py-2.5 hover:bg-teal-50 transition-colors bg-white">
                    Export Report
                  </button>
                  <button className="w-full bg-[#11A6A1] text-white text-[13px] font-bold rounded-xl py-2.5 hover:bg-[#0f8b86] transition-colors shadow-sm">
                    Download Pdf
                  </button>
                </div>
              </div>

              {/* Remainder */}
              <div className="col-span-4 bg-white rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                <div className="text-[15px] font-semibold text-gray-800 mb-5">Remainder</div>
                <div className="space-y-4">
                  {reminders.map((r, i) => (
                    <div key={i} className="bg-[#11A6A112] rounded-xl p-4 flex justify-between items-center group cursor-pointer hover:bg-[#8DD4D2] transition-colors">
                      <div>
                        <div className={`font-semibold text-[13px] mb-1 ${r.amount === 'expires in 3 days' ? 'text-gray-800' : 'text-gray-900'}`}>{r.amount}</div>
                        <div className="text-gray-500 text-[11px] font-medium leading-relaxed max-w-[200px]">{r.desc}</div>
                      </div>
                      <button className="bg-white text-gray-800 font-semibold w-[110px] h-[30px] flex items-center justify-center rounded-lg text-[11px] shadow-sm hover:bg-gray-50 whitespace-nowrap tracking-wide">
                        {r.type === "send" ? "Send Reminder" : "View"}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activities */}
              <div className="col-span-5 bg-white rounded-2xl p-5 shadow-[0_2px_10px_rgba(0,0,0,0.02)] flex flex-col">
                <div className="text-[15px] font-extrabold text-gray-800 mb-4">Recent Activities</div>
                <div className="space-y-0 flex-1 flex flex-col">
                  {activities.map((a, i) => (
                    <div key={i} className={`flex items-center gap-3 py-3 ${i !== activities.length - 1 ? 'border-b border-gray-100' : ''}`}>
                      <div className="w-[42px] h-[42px] rounded-full overflow-hidden shrink-0 border border-gray-100">
                        {a.isAvatar ? (
                          <img src={`https://i.pravatar.cc/150?img=${i + 20}`} alt="Avatar" className="w-full h-full object-cover" />
                        ) : (
                          <img src={`https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&q=80`} alt="Home" className="w-full h-full object-cover" />
                        )}
                      </div>
                      <div className="flex-1 min-w-0 pr-2 pb-1">
                        <div className="font-extrabold text-gray-800 text-[12px] mb-0.5">{a.type}</div>
                        <div className="text-gray-500 text-[11px] font-medium leading-tight truncate">{a.detail}</div>
                      </div>
                      {a.amount && (
                        <div className="text-[#11A6A1] text-[13px] font-extrabold shrink-0">
                          {a.amount}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
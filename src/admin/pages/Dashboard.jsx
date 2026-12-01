import {
  Users,
  BookOpen,
  ShieldCheck,
  TrendingUp,
  FileText,
  CheckCircle,
  XCircle,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import { formatCurrency } from "../../shared/utils/formatCurrency";

const stats = [
  { title: "Total Members", value: "50", icon: Users },
  { title: "Total Course", value: "6", icon: BookOpen },
  { title: "Total KYC", value: "5", icon: ShieldCheck },
  {
    title: "Level Income",
    value: "₹138,396.64",
    icon: TrendingUp,
    highlight: true,
  },
  { title: "Total Requests", value: "6", icon: FileText },
  { title: "Total Approved", value: "5", icon: CheckCircle },
  { title: "Total Rejected", value: "1", icon: XCircle },
  { title: "Total Pending", value: "0", icon: Clock },
];

const payoutData = [
  {
    id: 1,
    user: "Eric",
    ref: "ASO000019",
    reqAmount: 4000,
    tds: 280,
    admin: 0,
    withdraw: 3720,
    status: "Approved",
    date: "12 Nov 2026",
  },
  {
    id: 2,
    user: "Dayashankar",
    ref: "ASO000049",
    reqAmount: 349.3,
    tds: 17.47,
    admin: 17.47,
    withdraw: 314.37,
    status: "Approved",
    date: "11 Nov 2026",
  },
];

export default function Dashboard() {
  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-ink">Welcome back, Admin</h1>
          <p className="text-sm text-body mt-1">
            Here is what's happening with your platform today.
          </p>
        </div>
      </div>

      {/* STAT CARDS - MINIMAL PREMIUM DESIGN */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <div
            key={i}
            className={`bg-white rounded-xl border border-line p-5 transition-shadow hover:shadow-md ${stat.highlight ? "ring-1 ring-brand-500 shadow-sm" : ""}`}
          >
            <div className="flex justify-between items-start">
              <p className="text-sm font-medium text-body">{stat.title}</p>
              <div className="p-2 bg-brand-50 rounded-lg text-brand-600">
                <stat.icon size={18} />
              </div>
            </div>
            <h3
              className={`text-2xl font-bold mt-3 ${stat.highlight ? "text-brand-600" : "text-ink"}`}
            >
              {stat.value}
            </h3>
            <div className="mt-4 flex items-center text-xs font-medium text-brand-600 hover:text-brand-700 cursor-pointer">
              View details <ArrowUpRight size={14} className="ml-1" />
            </div>
          </div>
        ))}
      </div>

      {/* PAYOUT TABLE */}
      <div className="bg-white rounded-xl border border-line shadow-sm overflow-hidden mt-8">
        <div className="p-5 border-b border-line flex justify-between items-center">
          <div>
            <h2 className="text-lg font-semibold text-ink">
              Recent Payout Requests
            </h2>
            <p className="text-sm text-body">
              Pending and recently completed requests.
            </p>
          </div>
          <button className="text-sm font-medium text-brand-600 hover:text-brand-700 bg-brand-50 px-3 py-1.5 rounded-md">
            View All
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-page text-body border-b border-line">
              <tr>
                <th className="px-5 py-3 font-medium">User</th>
                <th className="px-5 py-3 font-medium">Ref Code</th>
                <th className="px-5 py-3 font-medium">Requested</th>
                <th className="px-5 py-3 font-medium">TDS</th>
                <th className="px-5 py-3 font-medium">Admin</th>
                <th className="px-5 py-3 font-medium">Net Payable</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {payoutData.map((row) => (
                <tr key={row.id} className="hover:bg-page/50 transition-colors">
                  <td className="px-5 py-3.5 font-medium text-ink">
                    {row.user}
                  </td>
                  <td className="px-5 py-3.5 text-body">{row.ref}</td>
                  <td className="px-5 py-3.5">
                    {formatCurrency(row.reqAmount)}
                  </td>
                  <td className="px-5 py-3.5 text-red-500">
                    -{formatCurrency(row.tds)}
                  </td>
                  <td className="px-5 py-3.5 text-red-500">
                    -{formatCurrency(row.admin)}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-ink">
                    {formatCurrency(row.withdraw)}
                  </td>
                  <td className="px-5 py-3.5">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
                      <CheckCircle size={12} /> {row.status}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-body">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

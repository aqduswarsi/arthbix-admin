import { useState } from "react";
import { List, Wallet, Filter, RotateCcw } from "lucide-react";
import { formatCurrency } from "../../shared/utils/formatCurrency";

const initialData = [
  {
    id: 1,
    package: "Career Package",
    amount: 6999,
    level: "Level 1",
    percent: "70.00%",
    income: 4899.3,
    fromUser: "ASO000014",
    date: "18 Nov 2026 05:33 AM",
  },
  {
    id: 2,
    package: "Premium Package",
    amount: 10999,
    level: "Level 1",
    percent: "70.00%",
    income: 7699.3,
    fromUser: "ASO000051",
    date: "16 Nov 2026 01:04 PM",
  },
  {
    id: 3,
    package: "Skill Master",
    amount: 499,
    level: "Level 2",
    percent: "5.00%",
    income: 24.95,
    fromUser: "ASO000050",
    date: "11 Nov 2026 05:30 AM",
  },
  {
    id: 4,
    package: "Skill Master",
    amount: 499,
    level: "Level 1",
    percent: "70.00%",
    income: 349.3,
    fromUser: "ASO000050",
    date: "11 Nov 2026 05:30 AM",
  },
  {
    id: 5,
    package: "Skill Master",
    amount: 499,
    level: "Level 1",
    percent: "70.00%",
    income: 349.3,
    fromUser: "ASO000049",
    date: "11 Nov 2026 05:21 AM",
  },
  {
    id: 6,
    package: "Premium Package",
    amount: 10999,
    level: "Level 2",
    percent: "5.00%",
    income: 549.95,
    fromUser: "ASO000048",
    date: "11 Nov 2026 04:55 AM",
  },
  {
    id: 7,
    package: "Premium Package",
    amount: 10999,
    level: "Level 1",
    percent: "70.00%",
    income: 7699.3,
    fromUser: "ASO000048",
    date: "11 Nov 2026 04:55 AM",
  },
  {
    id: 8,
    package: "Premium Package",
    amount: 10999,
    level: "Level 2",
    percent: "5.00%",
    income: 549.95,
    fromUser: "ASO000047",
    date: "11 Nov 2026 04:54 AM",
  },
];

export default function LevelIncome() {
  const [data] = useState(initialData);
  const totalIncome = data.reduce((acc, curr) => acc + curr.income, 0);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="bg-white rounded-xl border border-line shadow-sm p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-brand-50 rounded-lg text-brand-600 mt-0.5">
            <List size={20} />
          </div>
          <div>
            <h1 className="text-lg font-bold text-ink">LEVEL INCOME HISTORY</h1>
            <p className="text-sm text-body mt-0.5">
              User: Shadab khan (Ref: ASO000001)
            </p>
          </div>
        </div>
      </div>

      {/* Gradient Banner */}
      <div className="bg-gradient-to-r from-brand-600 to-brand-500 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-white shadow-md">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-white/20 rounded-lg backdrop-blur-sm">
            <Wallet size={28} />
          </div>
          <h2 className="text-xl sm:text-2xl font-semibold tracking-wide">
            My Level Income (from referrals)
          </h2>
        </div>
        <div className="text-3xl sm:text-4xl font-bold tracking-tight">
          {formatCurrency(totalIncome)}
        </div>
      </div>

      {/* Filters & Table */}
      <div className="bg-white rounded-xl border border-line shadow-sm overflow-hidden">
        {/* Filter Bar */}
        <div className="p-4 border-b border-line flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-page/30">
          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="text-body">Show</span>
            <select className="px-2 py-1.5 border border-line rounded bg-white focus:outline-none">
              <option>10</option>
              <option>20</option>
              <option>50</option>
            </select>
            <span className="text-body">entries</span>

            <select className="px-3 py-1.5 border border-line rounded bg-white focus:outline-none ml-2">
              <option>All Packages</option>
              <option>Premium Package</option>
              <option>Skill Master</option>
              <option>Career Package</option>
            </select>

            <button className="flex items-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded transition-colors font-medium">
              <Filter size={14} /> Filter
            </button>
            <button className="flex items-center gap-1.5 bg-gray-500 hover:bg-gray-600 text-white px-4 py-1.5 rounded transition-colors font-medium">
              <RotateCcw size={14} /> Reset
            </button>
          </div>

          <div className="text-xs font-medium bg-blue-100 text-blue-700 px-3 py-1.5 rounded-full">
            Total Records: 92
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-ink text-white">
              <tr>
                <th className="px-4 py-3 font-medium text-xs">#</th>
                <th className="px-4 py-3 font-medium text-xs">Package</th>
                <th className="px-4 py-3 font-medium text-xs">Amount</th>
                <th className="px-4 py-3 font-medium text-xs">Level</th>
                <th className="px-4 py-3 font-medium text-xs">%</th>
                <th className="px-4 py-3 font-medium text-xs">Income</th>
                <th className="px-4 py-3 font-medium text-xs">
                  From User (Ref)
                </th>
                <th className="px-4 py-3 font-medium text-xs">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {data.map((row) => (
                <tr key={row.id} className="hover:bg-page/50 transition-colors">
                  <td className="px-4 py-3.5 text-body">{row.id}</td>
                  <td className="px-4 py-3.5 font-medium text-ink">
                    {row.package}
                  </td>
                  <td className="px-4 py-3.5 text-body">
                    {formatCurrency(row.amount)}
                  </td>
                  <td className="px-4 py-3.5 text-body">{row.level}</td>
                  <td className="px-4 py-3.5 text-body">{row.percent}</td>
                  <td className="px-4 py-3.5 font-semibold text-green-600">
                    {formatCurrency(row.income)}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className="font-mono text-xs text-body bg-page px-2 py-1 rounded border border-line inline-block">
                      {row.fromUser}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-xs text-body">{row.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Wallet, CheckCircle, XCircle, Clock, Check, X } from "lucide-react";
import { formatCurrency } from "../../shared/utils/formatCurrency";

const initialPayoutData = [
  {
    id: 1,
    user: "Eric",
    ref: "ASO000019",
    reqAmount: 4000,
    tds: 280,
    admin: 0,
    withdraw: 3720,
    status: "Approved",
    date: "12 Nov 2026, 09:05 AM",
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
    date: "11 Nov 2026, 12:47 PM",
  },
  {
    id: 3,
    user: "MAHTAB ALAM",
    ref: "ASO000044",
    reqAmount: 10000,
    tds: 500,
    admin: 500,
    withdraw: 9000,
    status: "Approved",
    date: "11 Nov 2026, 05:03 AM",
  },
  {
    id: 4,
    user: "pappu verma",
    ref: "ASO000003",
    reqAmount: 5000,
    tds: 250,
    admin: 250,
    withdraw: 4500,
    status: "Rejected",
    date: "08 Nov 2026, 10:35 AM",
  },
  {
    id: 5,
    user: "Eric",
    ref: "ASO000019",
    reqAmount: 597,
    tds: 29.85,
    admin: 29.85,
    withdraw: 537.3,
    status: "Approved",
    date: "30 Oct 2026, 06:52 PM",
  },
  {
    id: 6,
    user: "Eric",
    ref: "ASO000019",
    reqAmount: 30000,
    tds: 1500,
    admin: 1500,
    withdraw: 27000,
    status: "Approved",
    date: "29 Oct 2026, 03:27 PM",
  },
];

export default function Payouts() {
  const [payouts, setPayouts] = useState(initialPayoutData);

  const handleStatusChange = (id, newStatus) => {
    setPayouts(
      payouts.map((p) => (p.id === id ? { ...p, status: newStatus } : p)),
    );
  };

  // Calculate summary counts
  const pendingCount = payouts.filter((p) => p.status === "Pending").length;
  const approvedCount = payouts.filter((p) => p.status === "Approved").length;
  const rejectedCount = payouts.filter((p) => p.status === "Rejected").length;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Main Table Card */}
      <div className="bg-white rounded-xl border border-line shadow-sm overflow-hidden">
        {/* Header */}
        <div className="p-5 border-b border-line flex justify-between items-center bg-white">
          <div className="flex items-center gap-2">
            <div className="text-blue-600">
              <Wallet size={22} />
            </div>
            <h1 className="text-lg font-bold text-ink">Payout Report</h1>
          </div>
          <span className="text-sm text-body font-medium">
            Total Requests: {payouts.length}
          </span>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-page text-body border-b border-line">
              <tr>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  SR
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  User
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  Ref Code
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  Requested Amount
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  TDS (5%)
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  Admin (5%)
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  Withdrawal Amount
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  Status
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  Request Date
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase text-center">
                  Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {payouts.map((row) => (
                <tr key={row.id} className="hover:bg-page/50 transition-colors">
                  <td className="px-5 py-4 text-body">{row.id}</td>
                  <td className="px-5 py-4 font-semibold text-ink">
                    {row.user}
                  </td>
                  <td className="px-5 py-4">
                    <span className="font-mono text-xs text-body bg-page px-2.5 py-1.5 rounded-md border border-line inline-block">
                      {row.ref}
                    </span>
                  </td>
                  <td className="px-5 py-4 font-medium text-ink">
                    {formatCurrency(row.reqAmount)}
                  </td>
                  <td className="px-5 py-4 text-red-500">
                    -{formatCurrency(row.tds)}
                  </td>
                  <td className="px-5 py-4 text-red-500">
                    -{formatCurrency(row.admin)}
                  </td>
                  <td className="px-5 py-4 font-bold text-green-600">
                    {formatCurrency(row.withdraw)}
                  </td>

                  {/* Status Badge */}
                  <td className="px-5 py-4">
                    {row.status === "Approved" && (
                      <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-semibold bg-green-50 text-green-700 border border-green-200">
                        <CheckCircle size={14} /> Approved
                      </span>
                    )}
                    {row.status === "Rejected" && (
                      <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-semibold bg-red-50 text-red-700 border border-red-200">
                        <XCircle size={14} /> Rejected
                      </span>
                    )}
                    {row.status === "Pending" && (
                      <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md text-xs font-semibold bg-yellow-50 text-yellow-700 border border-yellow-200">
                        <Clock size={14} /> Pending
                      </span>
                    )}
                  </td>

                  <td className="px-5 py-4 text-xs text-body">{row.date}</td>

                  {/* Action Buttons */}
                  <td className="px-5 py-4 text-center">
                    {row.status === "Pending" ? (
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleStatusChange(row.id, "Approved")}
                          className="p-1.5 bg-green-100 text-green-700 hover:bg-green-200 rounded transition-colors"
                          title="Approve"
                        >
                          <Check size={16} />
                        </button>
                        <button
                          onClick={() => handleStatusChange(row.id, "Rejected")}
                          className="p-1.5 bg-red-100 text-red-700 hover:bg-red-200 rounded transition-colors"
                          title="Reject"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ) : (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-medium ${row.status === "Approved" ? "text-green-600" : "text-red-600"}`}
                      >
                        {row.status === "Approved" ? (
                          <CheckCircle size={14} />
                        ) : (
                          <XCircle size={14} />
                        )}
                        {row.status}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Summary */}
        <div className="p-4 border-t border-line bg-white flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-body">
          <span>Showing {payouts.length} requests</span>
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-yellow-400"></div>{" "}
              Pending: {pendingCount}
            </span>
            <span className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>{" "}
              Approved: {approvedCount}
            </span>
            <span className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-red-500"></div>{" "}
              Rejected: {rejectedCount}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

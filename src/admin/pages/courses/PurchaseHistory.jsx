import { useState } from "react";
import { Calendar, Search, RotateCcw } from "lucide-react";

const purchaseData = [
  // Placeholder data; this will be loaded from the backend.
  // { id: 1, userId: 'ASO000001', productName: 'Canva Mastery', qty: 1, price: 499, gst: 18, video: 'Yes', name: 'Shadab Khan', phone: '9876543210', paymentId: 'pay_12345', date: '2026-11-20' },
];

export default function PurchaseHistory() {
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [data] = useState(purchaseData);

  const handleReset = () => {
    setFromDate("");
    setToDate("");
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-line shadow-sm overflow-hidden">
        {/* Header & Filter Section */}
        <div className="p-6 border-b border-line">
          <h1 className="text-xl font-bold text-ink mb-6">
            Course Purchase Details
          </h1>

          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <label className="font-semibold text-ink">From:</label>
              <div className="relative">
                <Calendar
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-body"
                  size={16}
                />
                <input
                  type="date"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="pl-9 pr-3 py-2 bg-white border border-line rounded-lg text-body focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>

            <div className="flex items-center gap-2">
              <label className="font-semibold text-ink">To:</label>
              <div className="relative">
                <Calendar
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-body"
                  size={16}
                />
                <input
                  type="date"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="pl-9 pr-3 py-2 bg-white border border-line rounded-lg text-body focus:outline-none focus:border-brand-500"
                />
              </div>
            </div>

            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition-colors">
              <Search size={16} /> Filter
            </button>

            <button
              onClick={handleReset}
              className="text-blue-600 hover:text-blue-800 font-medium underline underline-offset-2 transition-colors ml-2"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Table Section */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-page text-body border-b border-line">
              <tr>
                <th className="px-4 py-3 font-semibold text-xs tracking-wider uppercase">
                  Sr. No
                </th>
                <th className="px-4 py-3 font-semibold text-xs tracking-wider uppercase">
                  UserId
                </th>
                <th className="px-4 py-3 font-semibold text-xs tracking-wider uppercase">
                  ProductName
                </th>
                <th className="px-4 py-3 font-semibold text-xs tracking-wider uppercase">
                  ProQuantity
                </th>
                <th className="px-4 py-3 font-semibold text-xs tracking-wider uppercase">
                  Price
                </th>
                <th className="px-4 py-3 font-semibold text-xs tracking-wider uppercase">
                  GST
                </th>
                <th className="px-4 py-3 font-semibold text-xs tracking-wider uppercase">
                  Video
                </th>
                <th className="px-4 py-3 font-semibold text-xs tracking-wider uppercase">
                  Name
                </th>
                <th className="px-4 py-3 font-semibold text-xs tracking-wider uppercase">
                  Phone
                </th>
                <th className="px-4 py-3 font-semibold text-xs tracking-wider uppercase">
                  PaymentId
                </th>
                <th className="px-4 py-3 font-semibold text-xs tracking-wider uppercase">
                  Purchase Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {data.length > 0 ? (
                data.map((row, index) => (
                  <tr
                    key={row.id}
                    className="hover:bg-page/50 transition-colors"
                  >
                    <td className="px-4 py-4 text-body">{index + 1}</td>
                    <td className="px-4 py-4 font-medium text-ink">
                      {row.userId}
                    </td>
                    <td className="px-4 py-4 text-body">{row.productName}</td>
                    <td className="px-4 py-4 text-body text-center">
                      {row.qty}
                    </td>
                    <td className="px-4 py-4 text-body">₹{row.price}</td>
                    <td className="px-4 py-4 text-body">{row.gst}%</td>
                    <td className="px-4 py-4 text-body">{row.video}</td>
                    <td className="px-4 py-4 font-medium text-ink">
                      {row.name}
                    </td>
                    <td className="px-4 py-4 text-body">{row.phone}</td>
                    <td className="px-4 py-4 text-xs font-mono text-body">
                      {row.paymentId}
                    </td>
                    <td className="px-4 py-4 text-body">{row.date}</td>
                  </tr>
                ))
              ) : (
                // Empty State
                <tr>
                  <td colSpan="11" className="px-4 py-16 text-center">
                    <div className="flex flex-col items-center justify-center text-body">
                      <span className="text-lg font-medium">
                        No Orders Found!
                      </span>
                      <span className="text-sm mt-1">
                        Try changing the date filter or check back later.
                      </span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

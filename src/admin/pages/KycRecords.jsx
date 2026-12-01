import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  XCircle,
  User,
  Mail,
  Code,
  Phone,
  CreditCard,
} from "lucide-react";

const kycData = [
  {
    id: 1,
    name: "Amit",
    userId: 196,
    refCode: "ASO000050",
    email: "amitkumarhero240@gmail.com",
    kycContact: "9297714632",
    userPhone: "9297714632",
    accountType: "Savings",
    bankName: "Indian overseas Bank",
    accountNo: "302101000012457",
    ifsc: "IOBA0003021",
    holderName: "Amit Kumar",
    pan: "AGYNF0000A",
    upi: "",
    status: "Approved",
    submitDate: "11 Nov 2026, 05:47 AM",
  },
  {
    id: 2,
    name: "Dayashankar",
    userId: 195,
    refCode: "ASO000049",
    email: "dayashankarkumar7970@gmail.com",
    kycContact: "7970886728",
    userPhone: "7970886728",
    accountType: "Savings",
    bankName: "Indian overseas bank",
    accountNo: "302101000012756",
    ifsc: "IOBA0003021",
    holderName: "Dayashankar mehta",
    pan: "ASDFG0000A",
    upi: "",
    status: "Approved",
    submitDate: "11 Nov 2026, 05:42 AM",
  },
  {
    id: 3,
    name: "MAHTAB ALAM",
    userId: 190,
    refCode: "ASO000044",
    email: "mahtab12@gmail.com",
    kycContact: "7004310162",
    userPhone: "7004310162",
    accountType: "Savings",
    bankName: "HDFC BANK",
    accountNo: "50100218545079",
    ifsc: "HDFC0001743",
    holderName: "Mahtab Alam",
    pan: "BHOPA5164N",
    upi: "",
    status: "Approved",
    submitDate: "11 Nov 2026, 05:01 AM",
  },
];

export default function KycRecords() {
  return (
    <div className="max-w-[1400px] mx-auto space-y-6">
      {/* Top Summary Card */}
      <div className="bg-white rounded-xl border border-line shadow-sm p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-brand-50 rounded-xl text-brand-600">
            <ShieldCheck size={24} />
          </div>
          <h1 className="text-xl font-bold text-ink">KYC Report</h1>
        </div>

        <div className="flex flex-wrap gap-3">
          <div className="px-5 py-3 rounded-lg border border-line bg-page text-center min-w-[100px]">
            <p className="text-2xl font-bold text-ink">5</p>
            <p className="text-xs text-body font-medium mt-1">Total</p>
          </div>
          <div className="px-5 py-3 rounded-lg border border-green-200 bg-green-50 text-center min-w-[100px]">
            <p className="text-2xl font-bold text-green-600 flex items-center justify-center gap-1">
              <CheckCircle2 size={16} /> 5
            </p>
            <p className="text-xs text-green-700 font-medium mt-1">Approved</p>
          </div>
          <div className="px-5 py-3 rounded-lg border border-yellow-200 bg-yellow-50 text-center min-w-[100px]">
            <p className="text-2xl font-bold text-yellow-600 flex items-center justify-center gap-1">
              <Clock size={16} /> 0
            </p>
            <p className="text-xs text-yellow-700 font-medium mt-1">Pending</p>
          </div>
          <div className="px-5 py-3 rounded-lg border border-red-200 bg-red-50 text-center min-w-[100px]">
            <p className="text-2xl font-bold text-red-600 flex items-center justify-center gap-1">
              <XCircle size={16} /> 0
            </p>
            <p className="text-xs text-red-700 font-medium mt-1">Rejected</p>
          </div>
        </div>
      </div>

      {/* Main Table Card */}
      <div className="bg-white rounded-xl border border-line shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-page text-body border-b border-line">
              <tr>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  #
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  User
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  Contact
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase text-center">
                  Account
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  Bank Details
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  PAN / UPI
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  Passbook
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  Status
                </th>
                <th className="px-5 py-4 font-semibold text-xs tracking-wider uppercase">
                  Submitted
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {kycData.map((kyc) => (
                <tr key={kyc.id} className="hover:bg-page/50 transition-colors">
                  <td className="px-5 py-5 text-body">{kyc.id}</td>

                  {/* User Column */}
                  <td className="px-5 py-5">
                    <div className="flex flex-col gap-1.5">
                      <span className="font-bold text-ink">{kyc.name}</span>
                      <span className="text-xs text-body flex items-center gap-1.5">
                        <User size={12} /> User ID: {kyc.userId}
                      </span>
                      <span className="text-xs text-body flex items-center gap-1.5">
                        <Code size={12} /> {kyc.refCode}
                      </span>
                      <span className="text-xs text-body flex items-center gap-1.5">
                        <Mail size={12} /> {kyc.email}
                      </span>
                    </div>
                  </td>

                  {/* Contact Column */}
                  <td className="px-5 py-5">
                    <div className="flex flex-col gap-1.5">
                      <span className="text-xs text-body">KYC Contact:</span>
                      <span className="font-medium text-ink">
                        {kyc.kycContact}
                      </span>
                      <span className="text-xs text-body mt-1">
                        User Phone:
                      </span>
                      <span className="font-medium text-ink">
                        {kyc.userPhone}
                      </span>
                    </div>
                  </td>

                  {/* Account Type */}
                  <td className="px-5 py-5 text-center">
                    <span className="inline-flex px-3 py-1 bg-cyan-50 text-cyan-700 text-xs font-medium rounded-md border border-cyan-100">
                      {kyc.accountType}
                    </span>
                  </td>

                  {/* Bank Details */}
                  <td className="px-5 py-5">
                    <div className="flex flex-col gap-0.5 text-xs">
                      <span className="font-semibold text-ink">
                        {kyc.bankName}
                      </span>
                      <span className="text-body">
                        Account: {kyc.accountNo}
                      </span>
                      <span className="text-body">IFSC: {kyc.ifsc}</span>
                      <span className="text-body">
                        Holder: {kyc.holderName}
                      </span>
                    </div>
                  </td>

                  {/* PAN / UPI */}
                  <td className="px-5 py-5">
                    <div className="flex flex-col gap-0.5 text-xs">
                      <span className="text-body">PAN: {kyc.pan}</span>
                      <span className="text-body">UPI: {kyc.upi || "-"}</span>
                    </div>
                  </td>

                  {/* Passbook Image */}
                  <td className="px-5 py-5">
                    <div className="w-16 h-12 bg-gray-200 rounded border border-line flex items-center justify-center overflow-hidden cursor-pointer">
                      {/* Placeholder for Image */}
                      <span className="text-[10px] text-gray-400">View</span>
                    </div>
                  </td>

                  {/* Status */}
                  <td className="px-5 py-5">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200">
                      <CheckCircle2 size={12} /> {kyc.status}
                    </span>
                  </td>

                  {/* Submitted Date */}
                  <td className="px-5 py-5 text-xs text-body">
                    {kyc.submitDate}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

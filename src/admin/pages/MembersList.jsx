import { Users, Search } from "lucide-react";

const membersData = [
  {
    id: 1,
    name: "Younus ansari",
    email: "younussodi@gmail.com",
    phone: "9523373540",
    package: "Premium Package",
    ref: "ASO000051",
  },
  {
    id: 2,
    name: "Amit",
    email: "amitkumarhero240@gmail.com",
    phone: "9297714632",
    package: "Skill Master",
    ref: "ASO000050",
  },
  {
    id: 3,
    name: "Dayashankar",
    email: "dayashankarkumar7970@gmail.com",
    phone: "7970886728",
    package: "Skill Master",
    ref: "ASO000049",
  },
  {
    id: 4,
    name: "Rahul Sharma",
    email: "rahul@example.com",
    phone: "9876543210",
    package: "Basic",
    ref: "ASO000048",
  },
];

export default function MembersList() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="bg-white rounded-xl border border-line shadow-sm overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-line flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-brand-50 rounded-lg text-brand-600">
              <Users size={20} />
            </div>
            <h2 className="text-xl font-bold text-ink">Members List</h2>
            <span className="bg-brand-100 text-brand-700 text-xs font-bold px-2.5 py-1 rounded-full">
              {membersData.length}
            </span>
          </div>

          <div className="relative w-full sm:w-72">
            <Search
              className="absolute left-3 top-1/2 -translate-y-1/2 text-body"
              size={16}
            />
            <input
              type="text"
              placeholder="Search members..."
              className="w-full pl-9 pr-4 py-2 bg-page border border-line rounded-lg text-sm focus:outline-none focus:border-brand-500"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-page text-body border-b border-line">
              <tr>
                <th className="px-6 py-4 font-medium">#</th>
                <th className="px-6 py-4 font-medium">Full Name</th>
                <th className="px-6 py-4 font-medium">Email</th>
                <th className="px-6 py-4 font-medium">Phone</th>
                <th className="px-6 py-4 font-medium">Package</th>
                <th className="px-6 py-4 font-medium">Ref Code</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {membersData.map((member) => (
                <tr
                  key={member.id}
                  className="hover:bg-page/50 transition-colors"
                >
                  <td className="px-6 py-4 text-body">{member.id}</td>
                  <td className="px-6 py-4 font-semibold text-ink">
                    {member.name}
                  </td>
                  <td className="px-6 py-4 text-body">{member.email}</td>
                  <td className="px-6 py-4 text-body">{member.phone}</td>
                  <td className="px-6 py-4">
                    <span className="inline-block px-2.5 py-1 bg-blue-50 text-blue-700 text-xs font-medium rounded-md border border-blue-100">
                      {member.package}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-xs text-body bg-page px-2.5 py-1.5 rounded-md border border-line inline-block">
                      {member.ref}
                    </span>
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

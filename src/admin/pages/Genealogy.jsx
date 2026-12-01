import React from "react";
import { Users } from "lucide-react";

// Dummy Data: Tumhare system ke hisaab se structure
const genealogyData = [
  {
    id: 1,
    memberId: "A",
    refCode: "ASO000001",
    name: "Admin Root",
    referrals: [
      { id: 142, refCode: "ASO000003" },
      { id: 145, refCode: "ASO000006" },
      { id: 154, refCode: "ASO000008" },
      { id: 155, refCode: "ASO000009" },
      { id: 156, refCode: "ASO000010" },
      { id: 157, refCode: "ASO000011" },
      { id: 158, refCode: "ASO000012" },
      { id: 159, refCode: "ASO000013" },
      { id: 160, refCode: "ASO000014" },
      { id: 161, refCode: "ASO000015" },
    ],
  },
  {
    id: 2,
    memberId: "A1",
    refCode: "ASO000003",
    name: "Level 1 Member 1",
    referrals: [
      { id: 143, refCode: "ASO000004" },
      { id: 144, refCode: "ASO000005" },
      { id: 146, refCode: "ASO000007" },
    ],
  },
  {
    id: 3,
    memberId: "A1",
    refCode: "ASO000006",
    name: "Level 1 Member 2",
    referrals: [], // No referrals case
  },
  {
    id: 4,
    memberId: "A1",
    refCode: "ASO000008",
    name: "Level 1 Member 3",
    referrals: [],
  },
];

export default function Genealogy() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header Section */}
      <div className="text-center mb-8">
        <h1 className="text-2xl font-bold text-ink flex items-center justify-center gap-2">
          <Users className="text-brand-600" size={28} /> My Genealogy Tree
        </h1>
        <p className="text-sm text-body mt-1">
          Admin Root → Multi Generation Referral Network
        </p>
      </div>

      {/* Main Tree Container */}
      <div className="bg-white rounded-xl border border-line shadow-sm p-6 overflow-x-auto">
        <div className="min-w-[800px] flex flex-col gap-12">
          {genealogyData.map((node, index) => (
            <div key={node.id} className="relative">
              {/* Generation Label - Right Side */}
              <div className="absolute right-0 -top-6 text-sm font-semibold text-ink">
                Generation {index === 0 ? 0 : 1}
              </div>

              <div className="flex items-start">
                {/* Root Node (Left Side) */}
                <div className="flex flex-col items-center w-28 shrink-0 relative z-10">
                  <div className="w-16 h-16 rounded-full border-2 border-red-500 flex items-center justify-center bg-red-50 text-red-500 mb-2">
                    <Users size={32} />
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-ink text-lg leading-none">
                      {node.memberId}
                    </p>
                    <p className="text-xs text-body mt-1">ID: {node.id}</p>
                    <p className="text-[10px] text-gray-400 mt-0.5">
                      {node.refCode}
                    </p>
                  </div>
                </div>

                {/* Connecting Line from Root */}
                <div className="w-12 h-[2px] bg-ink mt-8 shrink-0"></div>

                {/* Referrals Section */}
                <div className="flex-1 relative pl-4">
                  {node.referrals.length > 0 ? (
                    <>
                      {/* Horizontal Top Line */}
                      <div className="absolute top-8 left-0 right-0 h-[2px] bg-ink"></div>

                      {/* Referrals Flex Container */}
                      <div className="flex gap-8 pt-0 relative">
                        {node.referrals.map((ref) => (
                          <div
                            key={ref.id}
                            className="flex flex-col items-center relative w-20 shrink-0"
                          >
                            {/* Vertical Drop Line */}
                            <div className="absolute -top-8 w-[2px] h-8 bg-ink"></div>

                            {/* Semi-circle Node */}
                            <div className="w-14 h-7 rounded-t-full border-2 border-b-0 border-brand-500 bg-brand-50 flex items-end justify-center pb-1 text-brand-600 mt-8 relative z-10">
                              <Users size={18} />
                            </div>
                            <div className="text-center mt-1">
                              <p className="text-xs font-bold text-ink leading-none">
                                ID: {ref.id}
                              </p>
                              <p className="text-[10px] text-gray-400 mt-1">
                                {ref.refCode}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    // No Referrals Case
                    <div className="flex items-center h-20">
                      <div className="w-12 h-[2px] bg-gray-300 mr-4"></div>
                      <span className="text-sm text-gray-400">
                        No referrals
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

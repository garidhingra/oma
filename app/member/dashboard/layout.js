"use client";

export default function MemberDashboardLayout({ children }) {
  return (
    <div className="p-8">
      <div className="bg-white rounded-2xl shadow-sm p-6">
        {children}
      </div>
    </div>
  );
}

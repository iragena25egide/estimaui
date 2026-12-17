import React from "react"
import { Building2 } from "lucide-react"

interface AuthLayoutProps {
  children: React.ReactNode
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 font-sans text-slate-900">
      <div className="w-full max-w-[440px]">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          {/* Top Brand Header matching reference design */}
          <div className="bg-[#18212f] px-6 py-5 flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#c25e00] flex items-center justify-center shadow-sm">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-white tracking-tight">Estima</span>
          </div>

          {/* Form Content */}
          <div className="p-8">
            {children}
          </div>
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          &copy; {new Date().getFullYear()} Estima. All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default AuthLayout

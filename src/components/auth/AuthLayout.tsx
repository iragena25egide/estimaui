import React from "react"
import { Building2 } from "lucide-react"

interface AuthLayoutProps {
  children: React.ReactNode
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4 font-sans text-slate-900">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <div className="w-10 h-10 bg-slate-900 text-white flex items-center justify-center rounded-xl font-bold text-sm mx-auto mb-2 shadow-sm">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">Estima Platform</h1>
          <p className="text-xs text-slate-500 mt-0.5">Professional Construction Estimation & Takeoffs</p>
        </div>
        
        <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 sm:p-8">
          {children}
        </div>

        <p className="text-center text-xs text-slate-400 mt-6">
          &copy; {new Date().getFullYear()} Estima. All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default AuthLayout

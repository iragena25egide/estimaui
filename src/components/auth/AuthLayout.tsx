import React from "react"
import { Building2, CheckCircle2, ShieldCheck, Zap } from "lucide-react"

interface AuthLayoutProps {
  children: React.ReactNode
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex w-full font-sans text-slate-900 bg-slate-50">
      {/* Left Marketing / Brand Panel */}
      <div className="hidden lg:flex lg:w-1/2 bg-[#0f172a] text-white p-12 lg:p-16 flex-col justify-between relative overflow-hidden">
        {/* Background decorative glow */}
        <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shadow-md">
            <Building2 className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">Estima</span>
        </div>

        <div className="relative z-10 space-y-6 max-w-lg my-auto">
          <h1 className="text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
            Precision Construction Estimation & BIM Takeoffs
          </h1>
          <p className="text-slate-400 text-sm leading-relaxed">
            Streamline your bill of quantities, automate quantity surveying from IFC models, and manage multi-disciplinary cost breakdowns in one powerful platform.
          </p>

          <div className="space-y-3 pt-4">
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <CheckCircle2 className="w-5 h-5 text-blue-500 flex-shrink-0" />
              <span>Automated BIM IFC drawing quantity extraction</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <Zap className="w-5 h-5 text-blue-500 flex-shrink-0" />
              <span>Real-time rate analysis and labor productivity tracking</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-slate-300">
              <ShieldCheck className="w-5 h-5 text-blue-500 flex-shrink-0" />
              <span>Secure, role-based team collaboration and PDF reports</span>
            </div>
          </div>
        </div>

        <div className="relative z-10 text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Estima. All rights reserved.
        </div>
      </div>

      {/* Right Form Panel */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 bg-slate-50">
        <div className="w-full max-w-md">
          {/* Mobile brand header */}
          <div className="lg:hidden flex items-center gap-3 mb-8 justify-center">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center shadow-md">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">Estima</span>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-slate-200 p-8 w-full">
            {children}
          </div>

          <p className="text-center text-xs text-slate-400 mt-6 lg:hidden">
            &copy; {new Date().getFullYear()} Estima. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  )
}

export default AuthLayout

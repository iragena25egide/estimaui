import React from "react"
import { useNavigate } from "react-router-dom"
import { Building2, ArrowLeft, Home } from "lucide-react"
import { Button } from "@/components/ui/button"

const PageNotFound: React.FC = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6 font-sans text-slate-900">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-slate-200 p-8 text-center space-y-6">
        <div className="w-14 h-14 bg-blue-600 text-white flex items-center justify-center rounded-2xl mx-auto shadow-md">
          <Building2 className="w-7 h-7" />
        </div>

        <div className="space-y-2">
          <span className="text-xs font-bold text-blue-600 tracking-wider uppercase">Error 404</span>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
            Page not found
          </h1>
          <p className="text-sm text-slate-500">
            The page you are looking for doesn’t exist or has been moved.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 pt-2">
          <Button
            onClick={() => navigate(-1)}
            variant="outline"
            className="flex-1 border-slate-200 text-slate-700 hover:bg-slate-50 rounded-xl h-11"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go back
          </Button>
          <Button
            onClick={() => navigate("/dashboard")}
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white rounded-xl h-11 shadow-sm"
          >
            <Home className="w-4 h-4 mr-2" />
            Dashboard
          </Button>
        </div>
      </div>
    </div>
  )
}

export default PageNotFound

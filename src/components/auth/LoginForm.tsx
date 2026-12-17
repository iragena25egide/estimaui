import React, { useState, useEffect } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { Building2 } from "lucide-react"
import { useAuth } from "../../context/AuthContext"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"

interface LoginFormProps {
  switchToSignup: () => void
}

const LoginForm: React.FC<LoginFormProps> = ({ switchToSignup }) => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const inviteToken = searchParams.get("token")

  const { login, verifyOtp } = useAuth()

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")
  const [authLoading, setAuthLoading] = useState(false)

  const [currentStep, setCurrentStep] = useState<"credentials" | "otp">("credentials")
  const [verificationCode, setVerificationCode] = useState("")

  useEffect(() => {
    const savedEmail = localStorage.getItem("rememberedEmail")
    if (savedEmail) {
      setEmail(savedEmail)
      setRememberMe(true)
    }
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!email || !password) {
      setError("Please fill in all fields")
      return
    }

    try {
      setAuthLoading(true)
      const res = await login(email, password)

      if (rememberMe) {
        localStorage.setItem("rememberedEmail", email)
      } else {
        localStorage.removeItem("rememberedEmail")
      }

      if (res?.requiresVerification) {
        setCurrentStep("otp")
        toast.info("Verification Required", {
          description: "Please enter the 6-digit code sent to your email.",
        })
      } else {
        toast.success("Welcome back!", {
          description: "Successfully signed in to your account.",
        })
        navigate("/dashboard")
      }
    } catch (err: any) {
      console.error("Login submission error:", err)
      const message = err.response?.data?.message || err.message || "Invalid email or password"
      setError(message)
      toast.error("Login Failed", { description: message })
    } finally {
      setAuthLoading(false)
    }
  }

  return (
    <div className="w-full">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900 tracking-tight">Log in</h2>
        <p className="text-sm text-slate-500 mt-1">Welcome back to your projects</p>
      </div>

      {currentStep === "credentials" && (
        <form onSubmit={handleSubmit} className="space-y-4">
          {(error) && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-md">
              {error}
            </div>
          )}

          <div className="space-y-1.5">
            <Label className="text-slate-700 font-medium">Email</Label>
            <div className="relative">
              <svg
                className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <Input
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="focus-visible:ring-1 focus-visible:ring-blue-600 h-11 pl-10"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <Label className="text-slate-700 font-medium">Password</Label>
            <div className="relative">
              <svg
                className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="focus-visible:ring-1 focus-visible:ring-blue-600 h-11 pl-10 pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                {showPassword ? (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-4.803m5.596-3.856a3.375 3.375 0 11-4.753 4.753m4.753-4.753L3 3m9 21l9-9" />
                  </svg>
                )}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 cursor-pointer"
              />
              <span className="text-sm text-slate-600">Remember me</span>
            </label>
            <a
              href="#"
              onClick={(e) => e.preventDefault()}
              className="text-sm text-blue-600 font-medium hover:underline transition-colors"
            >
              Forgot password?
            </a>
          </div>

          <Button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white shadow-md h-11 cursor-pointer font-semibold tracking-wide rounded-lg transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed"
            disabled={authLoading}
          >
            {authLoading ? "Signing in..." : "→ Log in"}
          </Button>
        </form>
      )}

      {currentStep === "otp" && (
        <form className="space-y-6">
          <div className="flex justify-center mb-2">
            <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center">
              <svg className="w-6 h-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          <div className="text-center space-y-1">
            <p className="text-slate-600 text-sm">Please enter the code sent to</p>
            <p className="font-semibold text-slate-900">{email}</p>
          </div>

          <div className="flex gap-2 justify-center">
            {[0, 1, 2, 3, 4, 5].map((index) => (
              <input
                key={index}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={verificationCode[index] || ""}
                onChange={(e) => {
                  const newCode = verificationCode.split("")
                  newCode[index] = e.target.value.replace(/\D/g, "")
                  const code = newCode.join("").slice(0, 6)
                  setVerificationCode(code)
                  
                  if (e.target.value && index < 5) {
                    const nextInput = document.getElementById(`otp-${index + 1}`) as HTMLInputElement
                    nextInput?.focus()
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === "Backspace" && !verificationCode[index] && index > 0) {
                    const prevInput = document.getElementById(`otp-${index - 1}`) as HTMLInputElement
                    prevInput?.focus()
                  }
                }}
                id={`otp-${index}`}
                className={`w-11 h-12 rounded-lg border text-center text-lg font-semibold transition-all focus:outline-none bg-white ${
                  error
                    ? "border-red-500"
                    : "border-slate-200 hover:border-slate-300"
                } focus:border-blue-600 focus:ring-[3px] focus:ring-blue-600/20`}
              />
            ))}
          </div>
          {error && (
            <p className="text-xs text-red-600 text-center">{error}</p>
          )}
        </form>
      )}

      <p className="text-sm text-center text-slate-600 mt-6">
        New to Estima?{" "}
        <span
          onClick={switchToSignup}
          className="text-blue-600 cursor-pointer font-semibold hover:underline"
        >
          Sign up
        </span>
      </p>
    </div>
  )
}

export default LoginForm

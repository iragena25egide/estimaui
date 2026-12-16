import React, { useState, useEffect } from "react"
import { useNavigate, useSearchParams } from "react-router-dom"
import { Building2 } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { useAuth } from "../../context/AuthContext"

interface LoginFormProps {
  switchToSignup: () => void
}

type LoginStep = "credentials" | "otp"

const LoginForm: React.FC<LoginFormProps> = ({ switchToSignup }) => {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { login: login,  loading: authLoading, error: authError,verifyLoginOtp,loginWithGoogle,setAuthData } = useAuth()
  
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [verificationCode, setVerificationCode] = useState("")
  const [currentStep, setCurrentStep] = useState<LoginStep>("credentials")

  


useEffect(() => {
  const token = searchParams.get("token")
  const user = searchParams.get("user")

  if (token && user) {
    try {
      const parsedUser = JSON.parse(decodeURIComponent(user))

      setAuthData(token, parsedUser)

      window.history.replaceState({}, document.title, "/auth")

      const pendingInviteToken = sessionStorage.getItem("pendingInviteToken")
      if (pendingInviteToken) {
        sessionStorage.removeItem("pendingInviteToken")
        navigate(`/invite?token=${pendingInviteToken}`, { replace: true })
      } else {
        navigate("/dashboard", { replace: true })
      }
    } catch (err: any) {
      setError("Google login failed")
    }
  }
}, [searchParams, navigate, setAuthData])
  

  const handleVerifyOTP = async () => {
    setError(null)

    try {
      if (!verificationCode || verificationCode.length !== 6) {
        throw new Error("Please enter a valid 6-digit code")
      }

      await verifyLoginOtp(email, verificationCode)

      const pendingInviteToken = sessionStorage.getItem("pendingInviteToken")
      if (pendingInviteToken) {
        sessionStorage.removeItem("pendingInviteToken")
        navigate(`/invite?token=${pendingInviteToken}`, { replace: true })
      } else {
        navigate("/dashboard")
      }
    } catch (err: any) {
      setError(err.message || "OTP verification failed")
    }
  }


  const handleCredentialsSubmit = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault()
  setError(null)

  try {
    if (!email || !password) {
      throw new Error("Please fill in all fields")
    }
    const result = await login(email, password)

    // OTP DISABLED (testing): login() returns { token } and persists session
    if (result?.token) {
      const pendingInviteToken = sessionStorage.getItem("pendingInviteToken")
      if (pendingInviteToken) {
        sessionStorage.removeItem("pendingInviteToken")
        navigate(`/invite?token=${pendingInviteToken}`, { replace: true })
      } else {
        navigate("/dashboard", { replace: true })
      }
      return
    }

    // OTP ENABLED (production): advance to OTP step
    setCurrentStep("otp")
  } catch (err: any) {
    setError(err.message || "Login failed. Please try again.")
  }
}


  const handleGoogleLogin = () => {
    
    window.location.href = "http://localhost:3000/api/estimaApp/auth/google"
  }

useEffect(() => {
  if (verificationCode.length === 6 && !authLoading) {
    handleVerifyOTP()
  }
}, [verificationCode])
  
  return (
    <div className="relative">
      
      <div className="absolute w-96 h-96 bg-white/10 rounded-full blur-3xl top-10 -left-20 pointer-events-none" />
      <div className="absolute w-96 h-96 bg-purple-500/20 rounded-full blur-3xl bottom-10 right-0 pointer-events-none" />
      
      <Card className="w-full max-w-md shadow-2xl border border-slate-200/50 relative z-10 bg-white/95 backdrop-blur-sm">

        <div className="relative">
          <div className="absolute left-1/2 -top-16 transform -translate-x-1/2">
            <div className="w-16 h-16 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-md border border-slate-100">
              <Building2 className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>

      <CardHeader className="space-y-1 pb-4">
        <CardTitle className="text-3xl font-bold text-center text-slate-900">
          Welcome Back
        </CardTitle>
        <p className="text-sm text-slate-500 text-center">
          Enter your credentials to access your account
        </p>
      </CardHeader>

      <CardContent className="space-y-6">
        
        {(error || authError) && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm p-3 rounded-md">
            {error || authError}
          </div>
        )}

       
        <Button
          type="button"
          variant="outline"
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-2 cursor-pointer h-11 border border-slate-200 hover:border-slate-300 hover:bg-slate-100 text-slate-700 font-medium transition-all rounded-lg"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 48 48"
            width="18px"
            height="18px"
          >
            <path
              fill="#EA4335"
              d="M24 9.5c3.54 0 6.73 1.22 9.24 3.6l6.9-6.9C35.64 2.18 30.2 0 24 0 14.64 0 6.52 5.52 2.56 13.52l8.06 6.26C12.5 13.36 17.78 9.5 24 9.5z"
            />
            <path
              fill="#34A853"
              d="M46.5 24.5c0-1.7-.15-3.34-.42-4.92H24v9.32h12.68c-.55 2.96-2.24 5.46-4.76 7.14l7.32 5.7C43.96 37.5 46.5 31.5 46.5 24.5z"
            />
            <path
              fill="#4A90E2"
              d="M10.62 28.78a14.5 14.5 0 010-9.56l-8.06-6.26A24 24 0 000 24c0 3.88.93 7.55 2.56 10.96l8.06-6.18z"
            />
            <path
              fill="#FBBC05"
              d="M24 48c6.48 0 11.92-2.14 15.9-5.8l-7.32-5.7c-2.04 1.38-4.66 2.2-8.58 2.2-6.22 0-11.5-3.86-13.38-9.28l-8.06 6.18C6.52 42.48 14.64 48 24 48z"
            />
          </svg>
          Continue with Google
        </Button>

        <div className="flex items-center gap-3">
          <div className="h-px bg-slate-200 flex-1" />
          <span className="text-xs text-slate-500">OR</span>
          <div className="h-px bg-slate-200 flex-1" />
        </div>

        

       
        {currentStep === "credentials" && (
          <form onSubmit={handleCredentialsSubmit} className="space-y-4">
            
            <div className="space-y-2">
              <Label>Email</Label>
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
                  placeholder="egide@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="focus-visible:ring-1 focus-visible:ring-black h-11 pl-10"
                />
              </div>
            </div>

            
            <div className="space-y-2">
              <Label>Password</Label>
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
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="focus-visible:ring-1 focus-visible:ring-black h-11 pl-10 pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  ) : (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-4.803m5.596-3.856a3.375 3.375 0 11-4.753 4.753m4.753-4.753L3 3m9 21l9-9" />
                    </svg>
                  )}
                </button>
              </div>
            </div>

            
            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-slate-900 focus:ring-slate-500 cursor-pointer"
                />
                <span className="text-sm text-slate-600">Remember me</span>
              </label>
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                className="text-sm text-slate-600 hover:text-slate-900 font-medium hover:underline transition-colors"
              >
                Forgot password?
              </a>
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-br from-slate-900 to-black hover:from-black hover:to-slate-900 text-white shadow-lg hover:shadow-xl h-11 cursor-pointer font-semibold tracking-wide rounded-lg transition-all duration-200 disabled:opacity-70 disabled:cursor-not-allowed active:scale-95"
              disabled={authLoading}
            >
              {authLoading ? "Signing in..." : "Sign In"}
            </Button>
          </form>
        )}

        
        {currentStep === "otp" && (
          <form className="space-y-6">
            <div className="flex justify-center mb-2">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center">
                <svg className="w-6 h-6 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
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
                  } focus:border-purple-500 focus:ring-[3px] focus:ring-purple-500/20`}
                />
              ))}
            </div>
            {error && (
              <p className="text-xs text-red-600 text-center">{error}</p>
            )}

            <div className="pt-4 flex justify-center opacity-60 pointer-events-none">
              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.3l6.5 3.6-6.5 3.6L5.5 7.9 12 4.3z"/></svg>
                Secured By Magic
              </div>
            </div>
          </form>
        )}

        
        <p className="text-sm text-center text-slate-600">
          Don’t have an account?{" "}
          <span
            onClick={switchToSignup}
            className="text-black cursor-pointer font-medium hover:underline"
          >
            Create account
          </span>
        </p>
        
      </CardContent>
      </Card>
    </div>
  )
}

export default LoginForm


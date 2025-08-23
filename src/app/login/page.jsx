"use client";
import React, { useState } from "react";
import { signIn } from "next-auth/react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import Link from "next/link";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    setLoading(false);

    if (res?.error) {
      Swal.fire({
        title: "Login Fail!",
        icon: "error",
        timer: 3000,
        confirmButtonColor: "#10B981",
      });
    } else {
      Swal.fire({
        title: "Logged In!",
        icon: "success",
        timer: 3000,
        confirmButtonColor: "#10B981",
      });
      window.location.href = "/"; // redirect to home page
    }
  };

  return (
    <div className="flex justify-center items-center py-6 bg-background px-4 min-h-screen">
      {/* Glass Card */}
      <Card className="w-full max-w-md bg-transparent backdrop-blur-md border border-border rounded-xl shadow-lg">
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-2xl font-bold text-foreground">
            Welcome Back
          </CardTitle>
          <p className="text-sm mt-1 text-muted-foreground/80">
            Sign in to your beauty account
          </p>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground/80">
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-md bg-white/70 text-foreground border border-border focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground/80">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="rounded-md bg-white/70 text-foreground border border-border focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* Remember me */}
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="remember"
                className="h-4 w-4 rounded accent-primary"
              />
              <Label
                htmlFor="remember"
                className="text-sm text-muted-foreground/80"
              >
                Remember me
              </Label>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              className="w-full rounded-md py-2 font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
              disabled={loading}
            >
              {loading ? "Logging in..." : "Login"}
            </Button>

            {/* Divider */}
            <div className="relative flex items-center py-4">
              <div className="flex-grow border-t border-border"></div>
              <span className="flex-shrink mx-4 text-sm text-muted-foreground/80">
                or
              </span>
              <div className="flex-grow border-t border-border"></div>
            </div>

            {/* Register Link */}
            <p className="text-sm text-center text-muted-foreground/80">
              Don't have an account?{" "}
              <Link
                href="/register"
                className="font-medium text-primary hover:underline"
              >
                Register
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login;

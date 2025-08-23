"use client";
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import Link from "next/link";

const Register = () => {
  return (
    <div className="flex justify-center items-center py-6 bg-background px-4">
      {/* Glass Card */}
      <Card className="w-full max-w-md bg-transparent backdrop-blur-md border border-border rounded-xl shadow-lg">
        <CardHeader className="text-center pb-2">
          <CardTitle className="text-2xl font-bold text-foreground">
            Create Account
          </CardTitle>
          <p className="text-sm mt-1 text-muted-foreground/80">
            Join Aurora Makeup Store
          </p>
        </CardHeader>
        <CardContent>
          <form className="space-y-4">
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground/80">
                Full Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter your full name"
                required
                className="rounded-md bg-white/70 text-popover border border-border focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>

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
                className="rounded-md bg-white/70 text-popover border border-border focus:border-primary focus:ring-1 focus:ring-primary"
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
                className="rounded-md bg-white/70 text-popover border border-border focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label htmlFor="confirm-password" className="text-foreground/80">
                Confirm Password
              </Label>
              <Input
                id="confirm-password"
                type="password"
                placeholder="Confirm your password"
                required
                className="rounded-md bg-white/70 text-popover border border-border focus:border-primary focus:ring-1 focus:ring-primary"
              />
            </div>

            {/* Submit */}
            <Button
              type="submit"
              className="w-full rounded-md py-2 font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              Register
            </Button>

            {/* Divider */}
            <div className="relative flex items-center py-4">
              <div className="flex-grow border-t border-border"></div>
              <span className="flex-shrink mx-4 text-sm text-muted-foreground/80">or</span>
              <div className="flex-grow border-t border-border"></div>
            </div>

            {/* Login Link */}
            <p className="text-sm text-center text-muted-foreground/80">
              Already have an account?
              <Link
                href="/login"
                className="font-medium text-primary hover:underline"
              >
                Login
              </Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;

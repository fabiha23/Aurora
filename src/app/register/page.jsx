"use client";
import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import swal from "sweetalert2"; // optional, if you want alerts
import Swal from "sweetalert2";

const Register = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;
    const name = form.name.value;
    const email = form.email.value;
    const password = form.password.value;
    const confirmPassword = form["confirm-password"].value;

    if (password !== confirmPassword) {
      swal("Error", "Passwords do not match", "error");
      setLoading(false);
      return;
    }

    try {
      const res = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        swal("Error", data.error || "Something went wrong", "error");
        setLoading(false);
        return;
      }

      // Automatically sign in after successful registration
      const result = await signIn("credentials", {
        redirect: false,
        email,
        password,
      });

      if (result?.ok) {
        Swal.fire({
                    title: 'Account Created!',
                    icon: 'success',
                    timer: 3000,
                    confirmButtonColor: '#10B981'
                });
        router.push("/products");

      } else {
        swal("Error", "Failed to login after registration", "error");
      }

    } catch (err) {
      console.error(err);
      swal("Error", "Something went wrong", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center items-center py-6 bg-background px-4">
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
          <form className="space-y-4" onSubmit={handleRegister}>
            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground/80">Full Name</Label>
              <Input className="border-border" id="name" type="text" placeholder="Enter your full name" required />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-foreground/80">Email</Label>
              <Input className="border-border" id="email" type="email" placeholder="Enter your email" required />
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-foreground/80">Password</Label>
              <Input className="border-border" id="password" type="password" placeholder="Enter your password" required />
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label htmlFor="confirm-password" className="text-foreground/80">Confirm Password</Label>
              <Input className="border-border" id="confirm-password" type="password" placeholder="Confirm your password" required />
            </div>

            {/* Submit */}
            <Button type="submit" className="w-full rounded-md py-2 font-medium bg-primary text-primary-foreground hover:bg-primary/90 transition-colors" disabled={loading}>
              {loading ? "Registering..." : "Register"}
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
              <Link href="/login" className="font-medium text-primary hover:underline"> Login</Link>
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default Register;

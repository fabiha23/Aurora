"use client";
import React from "react";
import Link from "next/link";
import ReUsableButton from "@/components/ui/ReUsableButton";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background p-6 flex flex-col items-center justify-center">
      <h1 className="text-3xl font-bold text-foreground mb-6">Dashboard</h1>
      <Link href="/dashboard/addProduct">
        <ReUsableButton variant="primary" withIcon>
          Add Product
        </ReUsableButton>
      </Link>
    </div>
  );
};

export default Dashboard;

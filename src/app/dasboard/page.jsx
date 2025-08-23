import React from "react";
import Link from "next/link";
import ReUsableButton from "@/components/ui/ReUsableButton";
import { FiPlus, FiBox } from "react-icons/fi";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6">
      <div className="max-w-md w-full text-center">
        {/* Icon/Illustration */}
        <div className="mb-8 flex justify-center">
          <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center">
            <FiBox className="text-4xl text-primary" />
          </div>
        </div>
        
        {/* Title */}
        <h1 className="text-3xl font-light text-foreground mb-4">Product Dashboard</h1>
        
        {/* Description */}
        <p className="text-muted-foreground mb-8 max-w-xs mx-auto">
          Manage your product catalog and inventory from one place.
        </p>
        
        {/* Add Product Button */}
        <Link href="/dasboard/addProduct" className="flex justify-center">
          <ReUsableButton 
            variant="primary" 
            withIcon
            className="px-8 py-3 text-lg "
          >
            <FiPlus className="mr-2" />
            Add Product
          </ReUsableButton>
        </Link>
        
        {/* Subtle Hint */}
        <p className="text-xs text-muted-foreground mt-6">
          Click above to add your first product
        </p>
      </div>
    </div>
  );
};

export default Dashboard;
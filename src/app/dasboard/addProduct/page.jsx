"use client";

import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import Swal from "sweetalert2";

const AddProduct = () => {
  const [loading, setLoading] = useState(false);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;
    const productData = {
      name: form.name.value,
      description: form.description.value,
      price: parseFloat(form.price.value),
      image: form.image.value,
      category: form.category.value,
      brand: form.brand.value,
      sku: form.sku.value,
      stock: parseInt(form.stock.value),
    };

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(productData),
      });

      const data = await res.json();

      if (!res.ok) {
        Swal;
      } else {
        Swal.fire({
          title: "Product Added!",
          icon: "success",
          timer: 3000,
          confirmButtonColor: "#10B981",
        });
        form.reset();
      }
    } catch (err) {
      console.error(err);
      Swal.fire({
        title: "Something Wrong!",
        icon: "error",
        timer: 3000,
        confirmButtonColor: "#10B981",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex justify-center py-12">
      <Card className="w-full max-w-2xl bg-background">
        <CardHeader>
          <CardTitle className="text-2xl">Add New Product</CardTitle>
        </CardHeader>
        <CardContent>
          <form className="space-y-4" onSubmit={handleAddProduct}>
            <div className="space-y-2">
              <Label htmlFor="name">Product Name</Label>
              <Input
                className="border-border"
                id="name"
                type="text"
                placeholder="Aurora Eyeshadow Palette"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                className="border-border"
                id="description"
                placeholder="Product description..."
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="price">Price ($)</Label>
              <Input
                className="border-border"
                id="price"
                type="number"
                placeholder="25"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="image">Image URL</Label>
              <Input
                className="border-border"
                id="image"
                type="text"
                placeholder="https://..."
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input
                className="border-border"
                id="category"
                type="text"
                placeholder="Eyes"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="brand">Brand</Label>
              <Input
                className="border-border"
                id="brand"
                type="text"
                placeholder="Aurora Beauty"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="sku">SKU</Label>
              <Input
                className="border-border"
                id="sku"
                type="text"
                placeholder="AE-PAL-001"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="stock">Stock</Label>
              <Input
                className="border-border"
                id="stock"
                type="number"
                placeholder="50"
                required
              />
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading ? "Adding..." : "Add Product"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default AddProduct;

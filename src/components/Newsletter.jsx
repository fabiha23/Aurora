"use client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Swal from "sweetalert2"

export function InputWithButton() {
  const handleSubscribe = () => {
    Swal.fire({
      title: 'Subscribed!',
      text: 'You have successfully subscribed to our newsletter.',
      icon: 'success',
      confirmButtonText: 'Awesome'
    })
  }

  return (
    <div className="flex w-full max-w-sm items-center gap-2">
      <Input type="email" placeholder="Email" />
      <Button type="button" className="bg-secondary border-white cursor-pointer" variant="outline" onClick={handleSubscribe}>
        Subscribe
      </Button>
    </div>
  )
}

"use client"

import { useState, FormEvent } from "react"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface SearchBarProps {
  size?: "sm" | "lg"
  className?: string
  placeholder?: string
}

export function SearchBar({
  size = "lg",
  className,
  placeholder = "Search any Indian company...",
}: SearchBarProps) {
  const [query, setQuery] = useState("")
  const router = useRouter()

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    const trimmed = query.trim()
    if (!trimmed) return
    router.push(`/company/${encodeURIComponent(trimmed)}`)
  }

  return (
    <form onSubmit={handleSubmit} className={cn("relative w-full", className)}>
      <div className="relative">
        <Search
          className={cn(
            "absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground",
            size === "lg" ? "h-5 w-5 left-4" : "h-4 w-4"
          )}
        />
        <Input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          autoFocus={size === "lg"}
          className={cn(
            "w-full border-border/50 bg-card pr-24",
            size === "lg"
              ? "h-14 pl-12 text-lg rounded-xl"
              : "h-10 pl-9 text-sm rounded-lg"
          )}
        />
        <Button
          type="submit"
          size={size === "lg" ? "default" : "sm"}
          className={cn(
            "absolute right-1.5 top-1/2 -translate-y-1/2",
            size === "lg" ? "h-10 px-5 rounded-lg" : "h-7 px-3 rounded-md text-xs"
          )}
        >
          Research
        </Button>
      </div>
    </form>
  )
}

"use client"

import * as React from "react"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar } from "@/components/ui/calendar"
import { Button } from "@/components/ui/button"
import { format } from "date-fns"

interface DatePickerProps {
  value?: string       // fecha en formato "YYYY-MM-DD"
  onChange: (date: string | undefined) => void
}

export default function DatePicker({ value, onChange }: DatePickerProps) {
  const [open, setOpen] = React.useState(false)

  const selectedDate = value ? new Date(value) : undefined

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button variant="outline" className="w-full">
          {selectedDate ? format(selectedDate, "yyyy-MM-dd") : "Selecciona fecha"}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0">
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={(date) => {
            onChange(date ? date.toISOString().split("T")[0] : undefined)
            setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

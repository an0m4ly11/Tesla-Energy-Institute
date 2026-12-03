import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function ScholarshipApplication() {
  return (
    <Link href="/contact">
      <Button size="sm">
        Connect for Full Application Package
        <ArrowRight className="ml-2 h-4 w-4" />
      </Button>
    </Link>
  )
}

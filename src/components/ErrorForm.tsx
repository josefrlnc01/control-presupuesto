import { type ReactNode } from "react"

type ErrorFormProps = {
    children : ReactNode
}

export default function ErrorForm({children} : ErrorFormProps) {
  return (
    <p className="bg-red-500 p-2 text-white font-bold text-sm text-center">{children}</p>
  )
}

import { useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Search } from 'lucide-react'

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group.tsx'

import type { ChangeEvent } from 'react'

export const Route = createFileRoute('/search')({
  component: RouteComponent,
})

function RouteComponent() {
  const [text, setText] = useState('')

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value)
  }
  const handleSubmit = () => {
    setText('')
  }
  return (
    <>
      <InputGroup>
        <InputGroupInput
          placeholder="Search..."
          value={text}
          onChange={handleChange}
        />
        <InputGroupAddon>
          <Search />
        </InputGroupAddon>
        <InputGroupAddon align="inline-end">
          <InputGroupButton onClick={handleSubmit}>Submit</InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </>
  )
}

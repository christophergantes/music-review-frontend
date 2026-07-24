import { useState } from 'react'
import { createFileRoute, Link } from '@tanstack/react-router'
import { Search } from 'lucide-react'

import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from '@/components/ui/input-group.tsx'

import type { Album } from '#/types/api.ts'
import type { ChangeEvent } from 'react'

export const Route = createFileRoute('/search')({
  component: RouteComponent,
})

function RouteComponent() {
  const [text, setText] = useState('')
  const [isSubmit, setIsSubmit] = useState(false)
  const [albums, setAlbums] = useState<Album[]>([])

  const searchAlbums = async (title: string) => {
    const res = await fetch(
      `http://localhost:8000/album/search/?title=${title}/`,
    )
    if (res.status === 200) {
      const data: Album[] = await res.json()
      setAlbums(data)
    }
  }

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setText(e.target.value)
  }
  const handleSubmit = async () => {
    await searchAlbums(text)
    setIsSubmit(true)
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
      {isSubmit && (
        <ul>
          {albums.map((album: Album) => (
            <li key={album.mbid}>
              <Link to="/$mbid" params={{ mbid: `${album.mbid}` }}>
                {album.title} by {album.artist.name} | {album.release_date}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}

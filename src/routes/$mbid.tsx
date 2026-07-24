import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'

import type { Album } from '#/types/api'

export const Route = createFileRoute('/$mbid')({
  component: RouteComponent,
})

function RouteComponent() {
  const { mbid } = Route.useParams()
  const [album, setAlbum] = useState<Album>()
  const [isLoading, setIsLoading] = useState(true)
  const fetchAlbum = async () => {
    const res = await fetch(`http://localhost:8000/album/external/${mbid}/`)
    if (res.status === 200) {
      const data: Album = await res.json()
      setAlbum(data)
    }
  }
  useEffect(() => {
    setIsLoading(true)
    fetchAlbum().then(() => setIsLoading(false))
  }, [mbid])
  return (
    <>
      {!isLoading && album && (
        <>
          <h1>{album.title}</h1>
          <hr />
          <p> {album.artist.name} </p>
          <p>{album.release_date}</p>
        </>
      )}
    </>
  )
}

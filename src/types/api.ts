export interface Artist {
  mbid: string
  name: string
}

export interface Album {
  mbid: string
  title: string
  artist: Artist
  release_date: string
  cover_art_url?: string
}

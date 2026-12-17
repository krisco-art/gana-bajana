# Gana Bajana hosted music library

This folder is the source for the site's hosted audio player.

## Add music

1. Add an audio file that Gana Bajana has permission to host to this folder (or a subfolder), for example `public/music/wedding/song-one.mp3`.
2. Edit `library.json` and add a playlist entry. The key must match the playlist's occasion name exactly.

Example:

```json
{
  "Wedding": [
    {
      "id": "wedding-01",
      "title": "Track title",
      "artist": "Artist name",
      "src": "/music/wedding/song-one.mp3"
    }
  ]
}
```

Supported formats depend on the visitor's browser. MP3 is the safest general-purpose choice. Keep files reasonably compressed for faster loading.

Do not upload commercial/copyrighted recordings unless you have the rights or permission to distribute them. The repository intentionally contains no sample copyrighted songs.

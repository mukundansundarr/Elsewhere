import type { ImageMetadata } from 'astro';

// Every image inside src/photos/<album-folder>/ becomes part of an album.
const modules = import.meta.glob<{ default: ImageMetadata }>(
  '/src/photos/**/*.{jpg,jpeg,JPG,JPEG,png,webp}',
  { eager: true }
);

export interface Photo {
  src: ImageMetadata;
  file: string;
}

export interface Album {
  slug: string;
  title: string;
  year?: string;
  photos: Photo[];
  cover: ImageMetadata;
}

// "2024-06-lisbon-portugal" -> { year: "2024", title: "Lisbon Portugal" }
function parseFolder(folder: string) {
  const m = folder.match(/^(\d{4})(?:-\d{2})?-?(.*)$/);
  const year = m ? m[1] : undefined;
  const rest = (m ? m[2] : folder) || folder;
    const title = rest
    .split('--')
    .map((part) =>
      part
        .split(/[-_\s]+/)
        .filter(Boolean)
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(' ')
    )
    .filter(Boolean)
    .join(' - ');
  return { year, title: title || folder };
}

export async function getAlbums(): Promise<Album[]> {
  const byFolder = new Map<string, Photo[]>();

  for (const [path, mod] of Object.entries(modules)) {
    const parts = path.split('/'); // ['', 'src', 'photos', folder, file]
    if (parts.length !== 5) continue;
    const [folder, file] = [parts[3], parts[4]];
    if (!byFolder.has(folder)) byFolder.set(folder, []);
    byFolder.get(folder)!.push({ src: mod.default, file });
  }

  const albums: Album[] = [];
  for (const [folder, photos] of byFolder) {
    photos.sort((a, b) => a.file.localeCompare(b.file, undefined, { numeric: true }));
    const coverPhoto = photos.find((p) => /^cover\./i.test(p.file)) ?? photos[0];
    const { year, title } = parseFolder(folder);
    albums.push({
      slug: folder.toLowerCase(),
      title,
      year,
      photos,
      cover: coverPhoto.src,
    });
  }

  // Newest first (folders starting with a year sort naturally)
  albums.sort((a, b) => b.slug.localeCompare(a.slug));
  return albums;
}

# GalleryMasonry Component

Komponen galeri masonry yang terintegrasi dengan Supabase untuk menampilkan koleksi foto dengan fitur view more dan modal detail.

## Fitur

- ✅ **Integrasi Supabase**: Mengambil data gambar dari API `/api/gallery`
- ✅ **View More**: Membatasi jumlah gambar yang ditampilkan dengan tombol "View More"
- ✅ **Modal Detail**: Menampilkan detail foto (title, caption, upload date) saat diklik
- ✅ **Responsive**: Layout masonry yang responsif untuk berbagai ukuran layar
- ✅ **Animasi**: Animasi smooth menggunakan GSAP
- ✅ **Hover Effects**: Scale dan color shift effects saat hover

## Penggunaan

### Basic Usage

```tsx
import GalleryMasonry from '@/components/GalleryMasonry';

export default function GalleryPage() {
  return (
    <div>
      <GalleryMasonry />
    </div>
  );
}
```

### Dengan Custom Props

```tsx
import GalleryMasonry from '@/components/GalleryMasonry';

export default function GalleryPage() {
  const handleImageClick = (item) => {
    console.log('Image clicked:', item);
  };

  return (
    <div>
      <GalleryMasonry
        initialLimit={8}           // Jumlah gambar awal yang ditampilkan
        category="photography"     // Filter berdasarkan kategori
        onImageClick={handleImageClick} // Callback saat gambar diklik
      />
    </div>
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `initialLimit` | `number` | `6` | Jumlah gambar awal yang ditampilkan |
| `category` | `string` | `undefined` | Filter gambar berdasarkan kategori |
| `onImageClick` | `(item: Item) => void` | `undefined` | Callback saat gambar diklik |

## Data Structure

Komponen mengharapkan data dari API dengan struktur:

```typescript
interface GalleryItem {
  id: string;
  url: string;
  caption?: string;
  title?: string;
  category?: string;
  uploaded_at: string;
  sort_order: number;
  active: boolean;
}
```

## Styling

Komponen menggunakan Tailwind CSS. Pastikan Tailwind CSS sudah dikonfigurasi di project Anda.

### Custom Styling

Anda dapat mengkustomisasi styling dengan menambahkan class CSS atau memodifikasi komponen:

```tsx
// Contoh custom styling untuk modal
const customModalStyle = {
  backgroundColor: 'rgba(0, 0, 0, 0.8)',
  // ... styling lainnya
};
```

## Dependencies

Pastikan dependencies berikut sudah terinstall:

```json
{
  "gsap": "^3.x.x",
  "@supabase/supabase-js": "^2.x.x"
}
```

## API Requirements

Komponen memerlukan API endpoint `/api/gallery` yang mengembalikan data dengan format:

```json
{
  "success": true,
  "message": "Data galeri berhasil diambil",
  "data": [
    {
      "id": "1",
      "url": "https://example.com/image.jpg",
      "caption": "Deskripsi gambar",
      "title": "Judul Gambar",
      "category": "photography",
      "uploaded_at": "2024-01-01T00:00:00Z",
      "sort_order": 1,
      "active": true
    }
  ]
}
```

## Error Handling

Komponen menangani berbagai kondisi error:

- **Loading State**: Menampilkan "Memuat galeri..." saat data sedang diambil
- **Error State**: Menampilkan pesan error jika gagal mengambil data
- **Empty State**: Menampilkan "Tidak ada gambar dalam galeri" jika tidak ada data

## Performance

- **Image Preloading**: Gambar di-preload sebelum ditampilkan untuk animasi yang smooth
- **Lazy Loading**: Hanya menampilkan gambar sesuai `initialLimit` untuk performa yang lebih baik
- **Responsive Images**: Layout masonry yang responsif untuk berbagai ukuran layar

## Browser Support

Komponen mendukung browser modern yang mendukung:
- CSS Grid
- ResizeObserver API
- ES6+ features
import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { gsap } from "gsap";
import { X } from "lucide-react";

const useMedia = (
  queries: string[],
  values: number[],
  defaultValue: number
): number => {
  const get = () =>
    values[queries.findIndex((q) => matchMedia(q).matches)] ?? defaultValue;
  const [value, setValue] = useState<number>(get);

  useEffect(() => {
    const handler = () => setValue(get);
    queries.forEach((q) => matchMedia(q).addEventListener("change", handler));
    return () =>
      queries.forEach((q) =>
        matchMedia(q).removeEventListener("change", handler)
      );
  }, [queries]);

  return value;
};

const useMeasure = <T extends HTMLElement>() => {
  const ref = useRef<T | null>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    if (!ref.current) return;
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setSize({ width, height });
    });
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  return [ref, size] as const;
};

const preloadImages = async (urls: string[]): Promise<void> => {
  await Promise.all(
    urls.map(
      (src) =>
        new Promise<void>((resolve) => {
          const img = new Image();
          img.src = src;
          img.onload = img.onerror = () => resolve();
        })
    )
  );
};

interface GalleryImage {
  id: string;
  title: string | null;
  caption: string | null;
  url: string;
  uploaded_at: string;
  category: string | null;
  sort_order: number;
  active: boolean;
}

interface MasonryItem {
  id: string;
  img: string;
  url: string;
  height: number;
  data: GalleryImage;
}

interface GridItem extends MasonryItem {
  x: number;
  y: number;
  w: number;
  h: number;
}

interface MasonryProps {
  items: MasonryItem[];
  onImageClick: (image: GalleryImage) => void;
}

const Masonry: React.FC<MasonryProps> = ({ items, onImageClick }) => {
  const columns = useMedia(
    [
      "(min-width:1500px)",
      "(min-width:1000px)",
      "(min-width:600px)",
      "(min-width:400px)",
    ],
    [5, 4, 3, 2],
    1
  );

  const [containerRef, { width }] = useMeasure<HTMLDivElement>();
  const [imagesReady, setImagesReady] = useState(false);

  useEffect(() => {
    preloadImages(items.map((i) => i.img)).then(() => setImagesReady(true));
  }, [items]);

  const grid = useMemo<GridItem[]>(() => {
    if (!width) return [];
    const colHeights = new Array(columns).fill(0);
    const gap = 16;
    const totalGaps = (columns - 1) * gap;
    const columnWidth = (width - totalGaps) / columns;

    return items.map((child) => {
      const col = colHeights.indexOf(Math.min(...colHeights));
      const x = col * (columnWidth + gap);
      const height = child.height / 2;
      const y = colHeights[col];

      colHeights[col] += height + gap;
      return { ...child, x, y, w: columnWidth, h: height };
    });
  }, [columns, items, width]);

  const hasMounted = useRef(false);

  useLayoutEffect(() => {
    if (!imagesReady) return;

    grid.forEach((item, index) => {
      const selector = `[data-key="${item.id}"]`;
      const animProps = { x: item.x, y: item.y, width: item.w, height: item.h };

      if (!hasMounted.current) {
        gsap.fromTo(
          selector,
          {
            opacity: 0,
            x: item.x,
            y: item.y + 100,
            width: item.w,
            height: item.h,
          },
          {
            opacity: 1,
            ...animProps,
            duration: 0.8,
            ease: "power3.out",
            delay: index * 0.05,
          }
        );
      } else {
        gsap.to(selector, {
          ...animProps,
          duration: 0.6,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    });

    hasMounted.current = true;
  }, [grid, imagesReady]);

  const handleMouseEnter = (id: string) => {
    gsap.to(`[data-key="${id}"]`, {
      scale: 0.95,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  const handleMouseLeave = (id: string) => {
    gsap.to(`[data-key="${id}"]`, {
      scale: 1,
      duration: 0.3,
      ease: "power2.out",
    });
  };

  return (
    <div ref={containerRef} className="relative w-full h-full">
      {grid.map((item) => (
        <div
          key={item.id}
          data-key={item.id}
          className="absolute box-content cursor-pointer"
          style={{ willChange: "transform, width, height, opacity" }}
          onClick={() => onImageClick(item.data)}
          onMouseEnter={() => handleMouseEnter(item.id)}
          onMouseLeave={() => handleMouseLeave(item.id)}
        >
          <div
            className="relative w-full h-full bg-cover bg-center rounded-lg shadow-lg"
            style={{ backgroundImage: `url(${item.img})` }}
          />
        </div>
      ))}
    </div>
  );
};

interface ModalProps {
  image: GalleryImage | null;
  onClose: () => void;
}

const ImageModal: React.FC<ModalProps> = ({ image, onClose }) => {
  if (!image) return null;

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="relative max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-black/50 hover:bg-black/70 text-white rounded-full transition-colors"
          aria-label="Close modal"
        >
          <X size={24} />
        </button>

        <div className="overflow-y-auto max-h-[90vh]">
          <img
            src={image.url}
            alt={image.title || "Gallery image"}
            className="w-full h-auto object-contain"
          />

          <div className="p-6 space-y-3">
            {image.title && (
              <h2 className="text-2xl font-bold text-gray-900">
                {image.title}
              </h2>
            )}
            {image.caption && (
              <p className="text-gray-700 leading-relaxed">{image.caption}</p>
            )}
            {image.category && (
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full">
                {image.category}
              </span>
            )}
            <p className="text-sm text-gray-500">
              Uploaded on {formatDate(image.uploaded_at)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const GallerySection: React.FC = () => {
  const [allImages, setAllImages] = useState<GalleryImage[]>([]);
  const [visibleCount, setVisibleCount] = useState(6);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchImages();
  }, []);

  const fetchImages = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/gallery");

      if (!response.ok) {
        throw new Error("Failed to fetch gallery images");
      }

      const result = await response.json();

      if (result.success && result.data) {
        setAllImages(result.data);
        setHasMore(result.data.length > 6);
      } else {
        setError(result.message || "Failed to load images");
      }
    } catch (err) {
      console.error("Error fetching images:", err);
      setError("Failed to load gallery images");
    } finally {
      setLoading(false);
    }
  };

  const visibleImages = allImages.slice(0, visibleCount);

  const masonryItems: MasonryItem[] = visibleImages.map((img) => ({
    id: img.id,
    img: img.url,
    url: "#",
    height: 600,
    data: img,
  }));

  const loadMore = () => {
    const newCount = visibleCount + 6;
    setVisibleCount(newCount);
    setHasMore(newCount < allImages.length);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-pulse text-lg text-gray-600">
          Loading gallery...
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-red-600">{error}</div>
      </div>
    );
  }

  if (allImages.length === 0) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-gray-600">No images found in gallery</div>
      </div>
    );
  }

  return (
    <div className="w-full px-4 py-12">
      <div className="max-w-7xl mx-auto">
        {/* <h1 className="text-4xl font-bold text-center mb-12 text-gray-900">
          Photo Gallery
        </h1> */}

        <div className="min-h-[600px] mb-8">
          <Masonry items={masonryItems} onImageClick={setSelectedImage} />
        </div>

        {hasMore && (
          <div className="flex justify-center mt-12">
            <button
              onClick={loadMore}
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              View More
            </button>
          </div>
        )}
      </div>

      <ImageModal
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
      />
    </div>
  );
};

export default GallerySection;

import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { Container } from "@/components/container";
import { CtaBand } from "@/components/cta-band";
import { JsonLd } from "@/components/json-ld";
import { PolaroidGallerySection } from "@/components/polaroid-gallery";
import { galleryPhotos } from "@/content/gallery";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Image Gallery",
  description:
    "Inside Ayu Lanka Ayurveda Hospital — consultations, herbal preparations, treatment rooms, and wellness spaces.",
  path: "/about/gallery",
  image: "/images/clinic-reception.jpg",
});

export default function GalleryPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "About", href: "/about" },
          { name: "Image Gallery", href: "/about/gallery" },
        ])}
      />

      <PageHero
        eyebrow="Ayu Lanka Ayurveda Hospital"
        title="Image Gallery"
        intro="Inside our consultation rooms, therapy suites, and herbal pharmacy."
        image="/images/clinic-reception.jpg"
        imageAlt="Reception at Ayu Lanka Ayurveda Hospital"
        breadcrumbs={[
          { name: "About", href: "/about" },
          { name: "Image Gallery" },
        ]}
      />

      <PolaroidGallerySection showHeader={false} showGalleryLink={false} />

      <section className="bg-sand py-14 sm:py-20">
        <Container>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {galleryPhotos.map((photo) => (
              <figure
                key={photo.src}
                className="group overflow-hidden rounded-2xl border border-forest/10 bg-ivory shadow-card"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-forest/5">
                  <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 95vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <figcaption className="px-5 py-3.5 text-[0.86rem] font-medium text-muted">
                  {photo.caption}
                </figcaption>
              </figure>
            ))}
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}

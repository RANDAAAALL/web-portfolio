import { ImageGallery } from "@/components/ui/gallery/image-gallery";
import { certificates } from "@/lib/values/certificates";

export default function CertificatesContainer() {
  return (
    <section aria-labelledby="page-title">
      <ImageGallery
        contain
        items={certificates.map(({ img, title, provider }) => ({
          src: img,
          alt: title,
          title,
          subtitle: provider,
        }))}
      />
    </section>
  );
}

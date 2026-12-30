
import Image from "next/image";

export type PageHeadProps = {
  title: string;
  photo: string;
  alt: string;
  description?: string;
  children?: React.ReactNode;
};

export default function PageHead({
  title,
  photo,
  alt,
  description,
  children,
}: PageHeadProps) {
  return (
    <section className="hero hero--page">
      <div className="hero__text">
        <h1>{title}</h1>
        <p>{description ?? children}</p>
      </div>

      <div className="hero__photo">
        <Image
          src={photo}
          alt={alt}
          fill
          priority
          sizes="(max-width: 900px) 100vw, 55vw"
        />
      </div>
    </section>
  );
}

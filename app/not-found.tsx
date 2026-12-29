import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section wrap lost">
      <Image src="/images/chat-carton.jpg" alt="Chat allongé dans un carton" width={886} height={565} />
      <h1>Cette page a déménagé</h1>
      <p>L’adresse n’existe pas ou n’existe plus.</p>
      <Link className="btn" href="/">Revenir à l’accueil</Link>
    </section>
  );
}

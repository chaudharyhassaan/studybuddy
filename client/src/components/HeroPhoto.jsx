import smallJpg from '../assets/hero-640.jpg';
import mediumJpg from '../assets/hero-960.jpg';
import largeJpg from '../assets/hero.jpg';
import smallWebp from '../assets/hero-640.webp';
import mediumWebp from '../assets/hero-960.webp';
import largeWebp from '../assets/hero.webp';

export default function HeroPhoto() {
  return (
    <picture className="absolute inset-0 block">
      <source
        type="image/webp"
        srcSet={`${smallWebp} 640w, ${mediumWebp} 960w, ${largeWebp} 1600w`}
        sizes="100vw"
      />
      <img
        src={largeJpg}
        srcSet={`${smallJpg} 640w, ${mediumJpg} 960w, ${largeJpg} 1600w`}
        sizes="100vw"
        width="1600"
        height="2400"
        fetchPriority="high"
        alt="A student doing homework at a table at night under a desk lamp."
        className="h-full w-full object-cover object-center md:object-[50%_70%]"
      />
    </picture>
  );
}

import Image from "next/image";

const HomeBanner = () => {
  return (
    <section className="w-full pb-14">
      <Image
        src="/image/banner.jpg" // put image in public folder
        alt="11.11 Sale Banner"
        width={1920}
        height={600}
        priority
        className="w-full h-auto"
      />
    </section>
  );
};

export default HomeBanner;

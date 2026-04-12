import Image from "next/image";
import PrimaryLinkButton from "../ui/PrimaryLinkButton";

const DashboardPreview = () => {
  return (
    <section className="py-20 lg:py-28 bg-[#090c2e] text-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="rounded-2xl overflow-hidden bg-navy shadow-2xl shadow-navy/30 p-1">
          <Image
            src="/DashboardPreview.svg"
            alt="CEHR Dashboard Preview"
            width={1292}
            height={509}
            className="w-full h-auto object-cover"
          />
        </div>

        <div className="text-center mt-8">
          <PrimaryLinkButton href="/" className="w-fit mx-auto">
            Request a Live Demo
          </PrimaryLinkButton>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;

import { Certificate } from "@/components/certificate";
import { Curriculum } from "@/components/curriculum";
import { Faq } from "@/components/faq";
import { Genres } from "@/components/genres";
import { Hero } from "@/components/hero";
import { Instructors } from "@/components/instructors";
import { MobileCta } from "@/components/mobile-cta";
import { Outcomes } from "@/components/outcomes";
import { Overview } from "@/components/overview";
import { Practice } from "@/components/practice";
import { Reasons } from "@/components/reasons";
import { Register } from "@/components/register";
import { Reveal } from "@/components/reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

/**
 * Section order follows the client script "LandingPage_03_NguoiDanChuongTrinhTruyenHinh" (S01–S13).
 * S12 (thank-you page) is the Google Form's confirmation message — text in `thankYou` (lib/content.ts).
 */
export default function Home() {
  return (
    <>
      <SiteHeader />
      <main id="noi-dung">
        <Hero />
        <Overview />
        <Reasons />
        <Instructors />
        <Curriculum />
        <Genres />
        <Practice />
        <Outcomes />
        <Certificate />
        <Faq />
        <Register />
      </main>
      <SiteFooter />
      <MobileCta />
      <Reveal />
    </>
  );
}

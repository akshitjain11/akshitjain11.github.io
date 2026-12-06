import Link from "next/link";
import { Section } from "@/components/Section";
import { SiteFooter } from "@/components/SiteFooter";
import { Sidebar } from "@/components/Sidebar";

export default function NotFound() {
  return (
    <main className="grid gap-x-10 gap-y-8 md:grid-cols-[15rem_minmax(0,1fr)]">
      <Sidebar asLink />

      <div>
        <Section title="404 Not Found">
          <p className="max-w-[60ch]">
            That page does not exist.{" "}
            <Link href="/">Return to the homepage</Link>.
          </p>
        </Section>

        <SiteFooter />
      </div>
    </main>
  );
}

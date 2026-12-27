import { ContactForm } from "@/components/contact-form";
import { CopyEmail } from "@/components/copy-email";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbs, pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Hire a Freelance Developer",
  description: "Tell Prosperity Adedayo what you need built: a website, web application or business system. A few sentences is enough to start.",
  path: "/contact",
  image: "contact",
});

export default function ContactPage() {
  return (
    <section>
      <JsonLd data={breadcrumbs([["Contact", "/contact"]])} />
      <div className="wrap form">
        <div>
          <h1>Tell me what you need built.</h1>
          <p className="lead">
            A few sentences is enough to start. Links to an existing site or document help.
          </p>
          <div className="direct">
            <p>Prefer email?</p>
            <a className="mail" href={`mailto:${site.email}`}>{site.email}</a>
            <CopyEmail small />
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

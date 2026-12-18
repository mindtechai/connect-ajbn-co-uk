import { PublicHeader } from "@/components/PublicHeader";
import {
  Building2,
  Database,
  ShieldCheck,
  Users,
  Clock,
  UserCheck,
  Baby,
  RefreshCw,
  Mail,
  Check,
  X,
  Lock,
  Table,
} from "lucide-react";

const SECTION_H2 =
  "font-display text-xl md:text-2xl font-semibold text-primary flex items-center gap-2.5 mb-3";
const ICON = "w-5 h-5 text-[hsl(var(--lions-gold))] shrink-0";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <PublicHeader />
      <main className="mx-auto max-w-[800px] px-4 py-8 md:py-12">
      <article className="max-w-none">
        <header className="mb-8 border-b pb-6">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-primary mb-2">
            Privacy Policy – AJBN Network App
          </h1>
          <p className="text-sm text-muted-foreground">
            <span className="font-medium text-foreground">Last Updated:</span> December 2026
          </p>
        </header>

        <section className="mb-10">
          <h2 className={SECTION_H2}>
            <Building2 className={ICON} aria-hidden="true" /> 1. Who We Are
          </h2>
          <ul className="space-y-1.5 text-foreground/90 leading-relaxed">
            <li><strong>AJBNETWORK LTD</strong> ("we", "us", "our")</li>
            <li><strong>Address:</strong> 13 Caddis Close, Stanmore, HA7 3TL, United Kingdom</li>
            <li><strong>ICO Registration:</strong> ZC068696</li>
          </ul>
          <p className="mt-3 text-foreground/90 leading-relaxed">
            We're committed to protecting your privacy under UK GDPR and the Data Protection Act 2018.
          </p>
        </section>

        <hr className="my-10 border-border" />

        <section className="mb-10">
          <h2 className={SECTION_H2}>
            <Lock className={ICON} aria-hidden="true" /> 2. AJBN Access Model
          </h2>
          <p className="text-foreground/90 leading-relaxed">
            AJBN Connect is a closed, members-only business network. Access to core features is gated by admin approval and member role:
          </p>
          <ul className="mt-3 space-y-2 text-foreground/90">
            <li>
              <strong>Full portal access</strong> — Member Directory, 1-2-1 Messaging, Referral Rewards and Capital Connect introductions are available only to approved AJBN members.
            </li>
            <li>
              <strong>Limited access before approval</strong> — non-members may register and view public information (for example, public events and this privacy policy), but cannot message members, view the directory, or claim rewards until an admin approves their membership.
            </li>
            <li>
              <strong>Verified professionals</strong> — all members are verified business professionals aged 18 or over. Membership may be refused or revoked if this is not the case.
            </li>
            <li>
              <strong>Impact Lions Club</strong> — charitable activities, fundraising and ESG reporting through AJBN Impact Lions Club (District 105A) are restricted to existing AJBN members. Prospective members cannot apply until their AJBN membership has been approved.
            </li>
          </ul>
        </section>

        <hr className="my-10 border-border" />

        <section className="mb-10">
          <h2 className={SECTION_H2}>
            <Database className={ICON} aria-hidden="true" /> 3. What Data We Collect
          </h2>
          <p className="text-foreground/90 leading-relaxed">
            When you use the AJBN Network app, we collect:
          </p>
          <ul className="mt-3 space-y-2 text-foreground/90">
            <li><strong>Your Profile:</strong> Name, job title, industry, company, bio</li>
            <li><strong>Contact Info (Private):</strong> Email and phone number — we keep these hidden from other users</li>
            <li><strong>Activity:</strong> Messages you send, connections you make</li>
            <li><strong>Visit Statistics:</strong> Lovable hosting analytics records pages viewed, clicks, referrers, approximate country, browser/operating system, device class, time on page, page-load performance and errors. This applies to the website and the published website loaded inside the iOS app, including native=ios. Analytics uses no analytics cookies or persistent device identifier and does not retain IP addresses or automatically attach member account IDs. Detailed analytics is retained for 90 days and daily summaries for one year. We do not use these statistics for advertising or cross-app tracking.</li>
          </ul>
          <p className="mt-3 text-foreground/90 leading-relaxed">
            <strong>How we collect it:</strong> directly from you when you register, sign in (by email, Apple or Google), complete your profile and use the app.
          </p>
          <p className="mt-3 text-foreground/90 leading-relaxed">
            <strong>Why we use it:</strong> to create and secure your account, verify and approve your membership, show your business profile to other approved members, deliver 1-2-1 messages, referrals and event bookings, send you service emails and notifications, respond to support requests, and review reports of offensive content. We do not use your data for advertising.
          </p>
          <h3 className="mt-5 font-semibold text-foreground">AI Business Matcher — your choice</h3>
          <p className="mt-2 text-foreground/90 leading-relaxed">
            Only after you explicitly agree, Find Matches sends your selected service category, any text you enter, and up to 60 shortlisted directory listings to Google Gemini via the Lovable AI Gateway. Listing fields are the listing reference (which may contain a member or company ID), listing type, contact name, business name, job title, service tags, city and short bio. Visible directory profile fields may therefore be processed when another member uses the matcher.
          </p>
          <p className="mt-3 text-foreground/90 leading-relaxed">
            Your account name, email and phone are not automatically added to the request. Private messages and directory email/phone details are not sent. Anything you type is sent, so do not enter private contact details or sensitive information. We store your service/context with your member ID for request limits. Your dated, versioned permission is remembered on this browser for your account; you can withdraw it by unticking the checkbox. Material disclosure changes require renewed agreement.
          </p>
          <p className="mt-3 text-foreground/90 leading-relaxed">
            Google states that prompts and responses under its paid Gemini API terms are not used for training or improving its products. This is not a zero-retention guarantee: provider safety monitoring and service logs may retain data. See <a href="https://aistudio.google.com/docs/terms" target="_blank" rel="noopener noreferrer" className="underline">Google's Gemini API terms</a>. AI suggestions are not recommendations; members must conduct their own due diligence.
          </p>

          <div className="mt-5 rounded-lg border border-border bg-muted/40 p-4">
            <p className="font-semibold text-foreground mb-2">We never collect:</p>
            <ul className="space-y-1.5 text-foreground/90 text-sm md:text-base">
              {[
                "Your precise (GPS) location",
                "Your contacts or calendar",
                "Your photos or files (the only photo we store is the profile photo you choose in account settings — no event photo uploads)",
                "Any data for ads or tracking",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <X className="w-4 h-4 mt-1 text-destructive shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <hr className="my-10 border-border" />

        <section className="mb-10">
          <h2 className={SECTION_H2}>
            <Table className={ICON} aria-hidden="true" /> 4. Data Types We Collect
          </h2>
          <p className="text-foreground/90 leading-relaxed mb-4">
            The table below lists the data types declared in App Store Connect for AJBN Connect. “Linked to You” means the data is tied to your account; “Used for Tracking” means it is shared with third parties for advertising or tracking — we do not do this.
          </p>
          <div className="overflow-x-auto rounded-lg border border-border">
            <table className="w-full text-sm text-left">
              <thead className="bg-muted/70 text-foreground font-semibold">
                <tr>
                  <th className="px-4 py-3 min-w-[12rem]">Data Type</th>
                  <th className="px-4 py-3">Linked to You</th>
                  <th className="px-4 py-3">Used for Tracking</th>
                  <th className="px-4 py-3 min-w-[14rem]">Purpose</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-foreground/90">
                {[
                  ["Name", "Yes", "No", "App Functionality"],
                  ["Email Address", "Yes", "No", "App Functionality"],
                  ["Phone Number", "Yes", "No", "App Functionality"],
                  ["Physical Address", "Yes", "No", "App Functionality — business/shop address"],
                  ["Emails or Text Messages", "Yes", "No", "App Functionality — 1-2-1 messaging for approved members only"],
                  ["Photos or Videos", "Yes", "No", "App Functionality — profile photos via Camera/Photo Library"],
                  ["Other User Content", "Yes", "No", "App Functionality — business profile, referrals, events"],
                  ["User ID", "Yes", "No", "App Functionality — member account ID gating full access"],
                  ["Usage Data / Product Interaction", "No", "No", "Analytics — page visits and clicks"],
                  ["Location / Coarse Location", "No", "No", "Analytics — approximate country"],
                  ["Diagnostics / Performance Data", "No", "No", "Analytics — page-load duration"],
                  ["Diagnostics / Other Diagnostic Data", "No", "No", "Analytics — browser/OS type, device class and errors"],
                ].map(([type, linked, tracking, purpose], i) => (
                  <tr key={type} className={i % 2 === 1 ? "bg-muted/30" : "bg-background"}>
                    <td className="px-4 py-3 font-medium">{type}</td>
                    <td className="px-4 py-3">{linked}</td>
                    <td className="px-4 py-3">{tracking}</td>
                    <td className="px-4 py-3">{purpose}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <hr className="my-10 border-border" />

        <section className="mb-10">
          <h2 className={SECTION_H2}>
            <ShieldCheck className={ICON} aria-hidden="true" /> 5. How We Protect Your Data
          </h2>
          <ul className="space-y-3 text-foreground/90">
            {[
              ["Your email and phone are never shown publicly.", "They're masked — other users can only message you through the app."],
              ["Secure connections:", "All data travels encrypted (like your bank's website)."],
              ["No selling your data:", "We never sell, trade, or share your information for money."],
              ["Your control:", "You can update or delete your profile anytime in the app settings, and request a copy of your data by emailing support@ajbn.co.uk."],
            ].map(([bold, rest]) => (
              <li key={bold} className="flex items-start gap-2.5">
                <Check className="w-5 h-5 mt-0.5 text-[hsl(var(--ajbn-teal))] shrink-0" aria-hidden="true" />
                <span><strong>{bold}</strong> {rest}</span>
              </li>
            ))}
          </ul>
        </section>

        <hr className="my-10 border-border" />

        <section className="mb-10">
          <h2 className={SECTION_H2}>
            <Users className={ICON} aria-hidden="true" /> 6. Who Can Access Your Data
          </h2>
          <ul className="space-y-2 text-foreground/90">
            <li><strong>You</strong> — full access to your own profile</li>
            <li><strong>Other users</strong> — only your name, title, company, and bio (if you choose to make them visible)</li>
            <li><strong>Our team</strong> — only to support you or fix technical issues</li>
            <li><strong>Legal authorities</strong> — only if required by law</li>
          </ul>
          <h3 className="mt-5 font-semibold text-foreground">Service providers we use</h3>
          <p className="mt-2 text-foreground/90 leading-relaxed">
            We share data only with the providers that run the app for us:
          </p>
          <ul className="mt-3 space-y-2 text-foreground/90">
            <li><strong>Supabase</strong> — account sign-in (authentication), database and file storage for your profile, messages and membership records</li>
            <li><strong>Lovable</strong> — website and app hosting, visit statistics, sending service emails, and the AI Business Matcher</li>
            <li><strong>Apple and Google</strong> — if you choose their sign-in methods; Google Gemini also processes the AI Business Matcher fields described above via the Lovable AI Gateway, after your explicit agreement</li>
          </ul>
          <p className="mt-3 text-foreground/90 leading-relaxed">
            Every third party we share data with must provide the same or equal protection of your data as set out in this policy, and may use it only to provide their service to us.
          </p>
        </section>

        <hr className="my-10 border-border" />

        <section className="mb-10">
          <h2 className={SECTION_H2}>
            <Clock className={ICON} aria-hidden="true" /> 7. How Long We Keep Your Data
          </h2>
          <p className="text-foreground/90 leading-relaxed">
            We keep your data while your account is active. If you delete your account, we remove your
            profile within 30 days. Some technical logs may be kept longer for security.
          </p>
        </section>

        <hr className="my-10 border-border" />

        <section className="mb-10">
          <h2 className={SECTION_H2}>
            <UserCheck className={ICON} aria-hidden="true" /> 8. Your Rights
          </h2>
          <p className="text-foreground/90 leading-relaxed">You can:</p>
          <ul className="mt-3 space-y-2 text-foreground/90">
            <li>
              Request a copy of your data by emailing{" "}
              <a href="mailto:support@ajbn.co.uk" className="font-medium text-teal underline underline-offset-2 hover:text-teal/80">
                support@ajbn.co.uk
              </a>
            </li>
            <li>Withdraw your consent and delete your account anytime from Account Settings (Delete My Account), or by emailing us</li>
            <li>Edit or delete your profile anytime</li>
            <li>Change privacy settings for your visibility</li>
            <li>
              Contact us with questions:{" "}
              <a href="mailto:support@ajbn.co.uk" className="font-medium text-teal underline underline-offset-2 hover:text-teal/80">
                support@ajbn.co.uk
              </a>
            </li>
          </ul>
          <p className="mt-3 text-foreground/90 leading-relaxed">
            If you're unhappy with how we handle your data, you can lodge a complaint with the
            Information Commissioner's Office (ICO) at{" "}
            <a href="https://ico.org.uk" target="_blank" rel="noopener noreferrer" className="font-medium text-teal underline underline-offset-2 hover:text-teal/80">
              ico.org.uk
            </a>.
          </p>
        </section>

        <hr className="my-10 border-border" />

        <section className="mb-10">
          <h2 className={SECTION_H2}>
            <Baby className={ICON} aria-hidden="true" /> 9. Children's Privacy
          </h2>
          <p className="text-foreground/90 leading-relaxed">
            Membership is for business professionals aged 18 or over. We do not knowingly collect data from anyone under 18.
          </p>
        </section>

        <hr className="my-10 border-border" />

        <section className="mb-10">
          <h2 className={SECTION_H2}>
            <RefreshCw className={ICON} aria-hidden="true" /> 10. Changes to This Policy
          </h2>
          <p className="text-foreground/90 leading-relaxed">
            We may update this policy occasionally. We'll tell you about big changes via email or in the app.
          </p>
        </section>

        <div className="rounded-lg border border-[hsl(var(--ajbn-teal))]/30 bg-[hsl(var(--ajbn-sky))]/50 p-5 flex items-start gap-3">
          <Mail className="w-5 h-5 mt-0.5 text-[hsl(var(--ajbn-navy))] shrink-0" aria-hidden="true" />
          <p className="text-foreground leading-relaxed">
            <strong>Questions?</strong> Email us:{" "}
            <a href="mailto:support@ajbn.co.uk" className="font-medium underline underline-offset-2">
              support@ajbn.co.uk
            </a>
          </p>
        </div>
      </article>
      </main>

      <footer className="border-t border-slate-200 py-6">
        <p className="mx-auto max-w-[800px] px-4 text-xs text-slate-500">
          AJBNetwork Limited 2026
        </p>
      </footer>
    </div>
  );
}

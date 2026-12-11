import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Shield } from "lucide-react";
import { logNavigationClick } from "../firebaseUtils";

const PrivacyPolicyPage = () => {
  return (
    <div className="min-h-screen pt-16 pb-12">
      {/* Header Banner */}
      <div className="relative overflow-hidden border-b border-white/[0.08] bg-gradient-to-b from-[#171d30]/90 via-[#101422] to-transparent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 pt-8 pb-8 md:pt-10 md:pb-10">
          <Link
            to="/"
            onClick={() => logNavigationClick("Back to Home", "/", "breadcrumb")}
            className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-gray-400 hover:text-white mb-4 md:mb-5 transition-colors"
          >
            <ArrowLeft size={14} />
            <span>Back to Home</span>
          </Link>

          <div className="flex items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-[#00b4d8]/15 border border-[#00b4d8]/35 text-[#38bdf8] text-[11px] font-extrabold uppercase tracking-[0.14em]">
              <Shield size={12} />
              Legal &amp; Privacy
            </span>
          </div>

          <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-2">
            Privacy Policy
          </h1>
          <p className="text-gray-400 text-sm">
            Last updated: February 03, 2025
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-8 py-8 md:py-10">
        <div className="bg-gradient-to-b from-[#1a1f30]/90 to-[#111522]/90 border border-white/10 rounded-2xl p-5 sm:p-6 md:p-10 space-y-7 md:space-y-8 text-sm sm:text-base text-gray-300 leading-relaxed disney-card-shadow break-words">
          <div className="space-y-4">
            <p>
              This Privacy Policy describes Our policies and procedures on the
              collection, use and disclosure of Your information when You use
              the Service and tells You about Your privacy rights and how the
              law protects You.
            </p>
            <p>
              We use Your Personal data to provide and improve the Service. By
              using the Service, You agree to the collection and use of
              information in accordance with this Privacy Policy. This Privacy
              Policy has been created with the help of the{" "}
              <a
                href="https://www.termsfeed.com/privacy-policy-generator/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#38bdf8] hover:underline"
              >
                Privacy Policy Generator
              </a>
              .
            </p>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">
              Interpretation and Definitions
            </h2>
            <h3 className="text-lg font-semibold text-[#38bdf8]">
              Interpretation
            </h3>
            <p>
              The words of which the initial letter is capitalized have meanings
              defined under the following conditions. The following definitions
              shall have the same meaning regardless of whether they appear in
              singular or in plural.
            </p>
          </div>

          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-[#38bdf8]">
              Definitions
            </h3>
            <p>For the purposes of this Privacy Policy:</p>
            <ul className="list-disc pl-6 space-y-3 text-sm md:text-base">
              <li>
                <strong className="text-white">Account</strong> means a unique
                account created for You to access our Service or parts of our
                Service.
              </li>
              <li>
                <strong className="text-white">Affiliate</strong> means an
                entity that controls, is controlled by or is under common
                control with a party, where &quot;control&quot; means ownership
                of 50% or more of the shares, equity interest or other
                securities entitled to vote for election of directors or other
                managing authority.
              </li>
              <li>
                <strong className="text-white">Application</strong> refers to
                OurShelves, the software program provided by the Company.
              </li>
              <li>
                <strong className="text-white">Company</strong> (referred to as
                either &quot;the Company&quot;, &quot;We&quot;, &quot;Us&quot;
                or &quot;Our&quot; in this Agreement) refers to OurShelves.
              </li>
              <li>
                <strong className="text-white">Country</strong> refers to:
                Indiana, United States
              </li>
              <li>
                <strong className="text-white">Device</strong> means any device
                that can access the Service such as a computer, a cellphone or a
                digital tablet.
              </li>
              <li>
                <strong className="text-white">Personal Data</strong> is any
                information that relates to an identified or identifiable
                individual.
              </li>
              <li>
                <strong className="text-white">Service</strong> refers to the
                Application.
              </li>
              <li>
                <strong className="text-white">Service Provider</strong> means
                any natural or legal person who processes the data on behalf of
                the Company.
              </li>
              <li>
                <strong className="text-white">Usage Data</strong> refers to
                data collected automatically, either generated by the use of the
                Service or from the Service infrastructure itself.
              </li>
              <li>
                <strong className="text-white">You</strong> means the individual
                accessing or using the Service.
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-white">
              Collecting and Using Your Personal Data
            </h2>
            <h3 className="text-lg font-semibold text-[#38bdf8]">
              Types of Data Collected
            </h3>

            <div className="space-y-3">
              <h4 className="text-base font-semibold text-white">
                Personal Data
              </h4>
              <p>
                While using Our Service, We may ask You to provide Us with
                certain personally identifiable information that can be used to
                contact or identify You. Personally identifiable information may
                include, but is not limited to:
              </p>
              <ul className="list-disc pl-6 space-y-1.5">
                <li>Email address</li>
                <li>First name and last name</li>
                <li>Phone number</li>
                <li>Usage Data</li>
              </ul>
            </div>

            <div className="space-y-3 pt-2">
              <h4 className="text-base font-semibold text-white">Usage Data</h4>
              <p>
                Usage Data is collected automatically when using the Service and
                may include information such as Your Device&apos;s IP address,
                browser type, browser version, the pages of our Service that You
                visit, the time and date of Your visit, and diagnostic data.
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-white">
              Security of Your Personal Data
            </h2>
            <p>
              The security of Your Personal Data is important to Us, but
              remember that no method of transmission over the Internet, or
              method of electronic storage is 100% secure.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-white">
              Children&apos;s Privacy
            </h2>
            <p>
              Our Service does not address anyone under the age of 13. We do not
              knowingly collect personally identifiable information from anyone
              under the age of 13.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-bold text-white">Contact Us</h2>
            <p>
              If you have any questions about this Privacy Policy, You can
              contact us by email:{" "}
              <a
                href="mailto:badhHarjyot99@gmail.com"
                className="text-[#38bdf8] hover:underline"
              >
                badhHarjyot99@gmail.com
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyPage;

import React from 'react';
import SEO from '../components/SEO';
import { SEO_DATA } from '../constants';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="bg-white pb-24">
      <SEO meta={SEO_DATA.privacyPolicy} />
      
      {/* Header */}
      <section className="bg-slate-50 py-16 md:py-24 border-b border-slate-100 mb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-5xl font-black text-slate-900 mb-6 uppercase tracking-tighter">Privacy Policy</h1>
          <div className="flex flex-col items-center gap-2">
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Effective Date: 29-11-2025</p>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Last Updated: 01-01-2026</p>
          </div>
        </div>
      </section>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="prose prose-slate prose-lg max-w-none">
          <p className="text-slate-600 leading-relaxed mb-8">
            <span className="font-bold text-slate-900">MANSINNOVION (OPC) PRIVATE LIMITED</span> Company is committed to protecting the privacy and personal data of its users, students, clients, partners, and visitors. This Privacy Policy explains how we collect, use, disclose, store, and protect personal information when you access or use our website, services, training programs, project solutions, or related offerings.
          </p>
          
          <p className="text-slate-600 leading-relaxed mb-12">
            By accessing or using our website or services, you agree to the terms of this Privacy Policy.
          </p>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-3">
              <span className="w-1.5 h-6 bg-orange-500 rounded-full"></span>
              1. Information We Collect
            </h2>
            <p className="text-slate-600 mb-4 font-medium italic">We may collect the following categories of information:</p>
            
            <div className="space-y-6">
              <div>
                <h3 className="font-bold text-slate-800 mb-2">a) Personal Information</h3>
                <ul className="list-disc pl-6 text-slate-600 space-y-1">
                  <li>Name</li>
                  <li>Email address</li>
                  <li>Phone number</li>
                  <li>Address (if required for services)</li>
                  <li>Educational details (college, course, specialization)</li>
                  <li>Project or training-related details</li>
                  <li>Government-issued identification (only when legally required)</li>
                </ul>
              </div>

              <div>
                <h3 className="font-bold text-slate-800 mb-2">b) Sensitive Personal Data (as per IT Rules, 2011)</h3>
                <ul className="list-disc pl-6 text-slate-600 space-y-1">
                  <li>Login credentials (username/password, if applicable)</li>
                  <li>Payment or transaction details (processed via secure third-party gateways)</li>
                </ul>
                <p className="text-sm text-orange-600 font-bold mt-2">We do not store complete credit/debit card details or CVV numbers.</p>
              </div>

              <div>
                <h3 className="font-bold text-slate-800 mb-2">c) Technical & Usage Information</h3>
                <ul className="list-disc pl-6 text-slate-600 space-y-1">
                  <li>IP address</li>
                  <li>Browser type and device information</li>
                  <li>Pages visited and interaction data</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-3">
              <span className="w-1.5 h-6 bg-orange-500 rounded-full"></span>
              2. Purpose of Data Collection
            </h2>
            <p className="text-slate-600 mb-4 italic">We collect and process personal data strictly for lawful and legitimate purposes, including:</p>
            <ul className="list-disc pl-6 text-slate-600 space-y-2">
              <li>Providing academic projects, training, consultancy, and technical services</li>
              <li>Communicating regarding inquiries, registrations, and service updates</li>
              <li>Processing payments and issuing invoices or confirmations</li>
              <li>Improving website functionality and user experience</li>
              <li>Research, analytics, and service enhancement</li>
              <li>Compliance with legal, regulatory, and contractual obligations</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-3">
              <span className="w-1.5 h-6 bg-orange-500 rounded-full"></span>
              3. Legal Basis for Processing (DPDP Act, 2023)
            </h2>
            <p className="text-slate-600 mb-4 italic">Personal data is processed based on one or more of the following lawful grounds:</p>
            <ul className="list-disc pl-6 text-slate-600 space-y-2">
              <li>Consent provided by the data principal</li>
              <li>Performance of a contract or service request</li>
              <li>Compliance with legal or regulatory obligations</li>
              <li>Legitimate business interests, provided they do not override user rights</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-3">
              <span className="w-1.5 h-6 bg-orange-500 rounded-full"></span>
              4. Consent
            </h2>
            <p className="text-slate-600 mb-4 italic">By submitting your information through our website or services, you:</p>
            <ul className="list-disc pl-6 text-slate-600 space-y-2">
              <li>Provide free, informed, specific, and unambiguous consent</li>
              <li>Acknowledge that data is collected only for stated purposes</li>
              <li>May withdraw consent at any time by contacting us (subject to legal obligations)</li>
            </ul>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-3">
              <span className="w-1.5 h-6 bg-orange-500 rounded-full"></span>
              5. Data Sharing and Disclosure
            </h2>
            <p className="text-slate-600 mb-4">We do not sell or rent personal data. We may share data only with:</p>
            <ul className="list-disc pl-6 text-slate-600 space-y-2">
              <li>Authorized employees, consultants, or mentors on a need-to-know basis</li>
              <li>Trusted third-party service providers (payment gateways, hosting providers, email services)</li>
              <li>Government authorities or regulators when required by law</li>
              <li>Legal or enforcement agencies pursuant to lawful requests</li>
            </ul>
            <p className="mt-4 text-slate-600 font-medium">All third parties are contractually obligated to maintain confidentiality and security.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-3">
              <span className="w-1.5 h-6 bg-orange-500 rounded-full"></span>
              6. Data Security Measures
            </h2>
            <p className="text-slate-600 mb-4">We implement reasonable security practices as required under Indian law, including:</p>
            <ul className="list-disc pl-6 text-slate-600 space-y-2">
              <li>Secure servers and encrypted databases</li>
              <li>Access control and authentication mechanisms</li>
              <li>Regular system monitoring and updates</li>
              <li>Restricted access to sensitive data</li>
            </ul>
            <p className="mt-4 text-slate-600 font-medium">Despite best efforts, no digital system is entirely secure. However, we take all reasonable steps to prevent unauthorized access, misuse, or disclosure.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-3">
              <span className="w-1.5 h-6 bg-orange-500 rounded-full"></span>
              7. Data Retention
            </h2>
            <p className="text-slate-600 mb-4 italic">Personal data is retained only:</p>
            <ul className="list-disc pl-6 text-slate-600 space-y-2">
              <li>For as long as necessary to fulfil the stated purpose</li>
              <li>As required by applicable laws and regulations</li>
              <li>Until consent is withdrawn (where applicable)</li>
            </ul>
            <p className="mt-4 text-slate-600">Once no longer required, data is securely deleted or anonymized.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-3">
              <span className="w-1.5 h-6 bg-orange-500 rounded-full"></span>
              8. Cookies Policy
            </h2>
            <p className="text-slate-600 mb-4">Our website may use cookies and similar technologies to:</p>
            <ul className="list-disc pl-6 text-slate-600 space-y-2">
              <li>Improve performance and functionality</li>
              <li>Analyse traffic and user behaviour</li>
              <li>Enhance user experience</li>
            </ul>
            <p className="mt-4 text-slate-600 italic text-sm">Users may disable cookies through browser settings, though certain features may not function properly.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-3">
              <span className="w-1.5 h-6 bg-orange-500 rounded-full"></span>
              9. User Rights (Data Principal Rights)
            </h2>
            <p className="text-slate-600 mb-4">Under applicable Indian data protection laws, users have the right to:</p>
            <ul className="list-disc pl-6 text-slate-600 space-y-2">
              <li>Access their personal data</li>
              <li>Request correction or updating of inaccurate data</li>
              <li>Withdraw consent for data processing</li>
              <li>Request deletion of personal data (subject to legal limits)</li>
              <li>Grievance redressal</li>
            </ul>
            <p className="mt-4 text-slate-600">Requests can be made via the contact details provided below.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-3">
              <span className="w-1.5 h-6 bg-orange-500 rounded-full"></span>
              10. Children’s Privacy
            </h2>
            <p className="text-slate-600">Our services are intended for students and professionals. We do not knowingly collect personal data from children below 18 years without verifiable parental or institutional consent.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-3">
              <span className="w-1.5 h-6 bg-orange-500 rounded-full"></span>
              11. Third-Party Links
            </h2>
            <p className="text-slate-600">Our website may contain links to third-party websites. We are not responsible for the privacy practices or content of such external sites. Users are advised to review their respective privacy policies.</p>
          </section>

          <section className="mb-12">
            <h2 className="text-2xl font-black text-slate-900 mb-6 uppercase tracking-tight flex items-center gap-3">
              <span className="w-1.5 h-6 bg-orange-500 rounded-full"></span>
              12. Policy Updates and Changes
            </h2>
            <p className="text-slate-600">We reserve the right to modify this Privacy Policy at any time to reflect changes in law, technology, or business practices. Updates will be posted on this page with a revised “Last Updated” date. Continued use of the website constitutes acceptance of the updated policy.</p>
          </section>

          <section className="mb-12 bg-slate-900 text-white p-8 rounded-3xl border border-slate-800">
            <h2 className="text-2xl font-black mb-6 uppercase tracking-tight">13. Grievance Officer & Contact Information</h2>
            <p className="mb-6 text-slate-400">In accordance with the Information Technology Act, 2000 and DPDP Act, 2023, the grievance officer details are as follows:</p>
            <div className="space-y-3 font-medium">
              <p><span className="text-orange-500 uppercase text-xs tracking-widest font-black block mb-1">Company Name</span> MANSINNOVION (OPC) PRIVATE LIMITED</p>
              <p><span className="text-orange-500 uppercase text-xs tracking-widest font-black block mb-1">Grievance Officer</span> Seedepudi Mahesh Kumar</p>
              <p><span className="text-orange-500 uppercase text-xs tracking-widest font-black block mb-1">Email</span> msnprojectsss@gmail.com</p>
              <p><span className="text-orange-500 uppercase text-xs tracking-widest font-black block mb-1">Address</span> 8-9, Pravathinagar, Somala, Chittoor District, AP, 517257</p>
            </div>
            <p className="mt-8 text-slate-400 text-sm italic">We aim to resolve grievances within the legally prescribed timeframe.</p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;

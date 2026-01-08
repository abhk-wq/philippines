import Header from '@/components/Header'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Terms and Conditions - Philippines Import Export Intelligence',
  description: 'Terms and conditions for using our Philippines trade data platform and services.',
}

export default function TermsAndConditions() {
  return (
    <main className="w-full">
      <Header />
      
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,_#3B82F6_1px,_transparent_1px)] bg-[size:30px_30px] opacity-20"></div>
        
        {/* Animated blur circles */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '1s'}}></div>
        <div className="absolute -bottom-20 left-1/2 w-72 h-72 bg-indigo-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '2s'}}></div>

        <div className="max-w-4xl mx-auto px-4 relative z-10">
          <div className="text-center text-white">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20 mb-6">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <span className="text-sm font-semibold">Legal Agreement</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Terms and Conditions
            </h1>
            <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto">
              Please read these terms carefully before using our platform and services.
            </p>
          </div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          {/* Introduction */}
          <div className="prose prose-lg max-w-none mb-12">
            <p className="text-gray-700 text-lg leading-relaxed">
              Please read the following Terms and Conditions for using our Online Platform and Services. By accessing or using our platform, websites, and our services, you hereby agree to be bound by the terms incorporated herein by reference. If you do not expressly agree to all the terms and conditions, then please do not access or use our websites or our services.
            </p>
          </div>

          {/* Acceptance of Terms */}
          <div className="mb-12 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Acceptance of Terms
              </h2>
            </div>
            <p className="text-gray-700">
              The following Terms and Conditions are a legally binding agreement that shall govern the relationship with our users and others who may interact or interface with our platform and services. These terms apply to all users and visitors of our Online Platform, Websites, and Services.
            </p>
          </div>

          {/* 1. Copyright and Trademark */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">1</span>
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                Copyright and Trademark Information
              </h2>
            </div>
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-100">
              <p className="text-gray-700">
                Information on this Website such as text, images, graphics, reports, data, links, and other materials contained on the Website are our property. Our logo is a registered trademark. Other product or service names or logos appearing on this Website are either trademarks or registered trademarks of our company.
              </p>
            </div>
          </div>

          {/* 2. Modification */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">2</span>
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Modification of Website, Data, and Content
              </h2>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 border border-purple-100">
              <p className="text-gray-700">
                This Website, Data, and Content are subject to modification to reflect technical, statistical, managerial, market-based, or similar changes that we determine in good faith are required or desirable. We also may make changes to any products or services, data coverage, or pricing of data offered on this Website at any time, without any prior notice.
              </p>
            </div>
          </div>

          {/* 3. Services */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">3</span>
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Services Through The Use Of Website
              </h2>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
              <p className="text-gray-700 mb-4">
                The Website provides certain services and features to users who:
              </p>
              <ul className="space-y-2">
                {[
                  'Made no purchases or obtained subscriptions',
                  'Made some form of purchase',
                  'Obtained a subscription for use of the services in exchange for a sum of fees'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
              <p className="text-gray-700 mt-4">
                The limitation in usage of the services and features depends on the kind of users, and each had to abide by the terms and conditions and privacy policy.
              </p>
            </div>
          </div>

          {/* 4. Right to Use Website */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">4</span>
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                Right To Use The Website And Services
              </h2>
            </div>
            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-100">
              <p className="text-gray-700">
                The right to use our website and services is limited in scope, revocable, personal, non-transferable, and non-exclusive. As long as you comply at all times with these terms and conditions, and subject to the limitations set forth herein, we will provide you the access to use the website and services. You are responsible for accessing any internet service(s) and/or any equipment to access the website and services.
              </p>
            </div>
          </div>

          {/* 5. Right to Use Content */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">5</span>
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Right To Use The Content
              </h2>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 border border-purple-100">
              <p className="text-gray-700 mb-4">
                You are allowed to view, copy, download, and print the content on either website or the Dashboard, under the given conditions that:
              </p>
              <ul className="space-y-2">
                {[
                  'The content will be used for your internal informational or educational purposes only',
                  'No part of the content shall be reproduced, transmitted or otherwise distributed in any form',
                  'Content with copyright and trademark notices shall not be removed',
                  'Content will not be modified, adapted or created derivative works',
                  'None of the content shall be mirrored for commercial or malicious purposes'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Important Disclaimers Section */}
          <div className="mb-12 bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold">Important Disclaimers</h2>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <span className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm">6</span>
                  Disclaimer to Use Data
                </h3>
                <p className="text-blue-100">
                  The services, data, information, and any other resource provided by us in any form are only for informational and educational purposes. We make full efforts to provide data 100% accurate, however, we are not responsible for any loss, damage, or business interruption due to our data.
                </p>
              </div>

              <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  <span className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center text-sm">7</span>
                  Disclaiming The Liability
                </h3>
                <p className="text-blue-100 mb-4">
                  All the content provided on this website does not claim or guarantee that:
                </p>
                <ul className="space-y-2 text-blue-100">
                  <li className="flex items-start gap-2">
                    <span className="text-white mt-1">•</span>
                    <span>The information provided is 100% accurate or complete</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-white mt-1">•</span>
                    <span>The functions provided on the website are error-free</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-white mt-1">•</span>
                    <span>There is no trace of defects or viruses from third-party sources</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* 8. Login Credentials */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">8</span>
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
                Login Credentials Safeguarding
              </h2>
            </div>
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
              <p className="text-gray-700 mb-4">
                You agree that you shall be responsible for protecting your username and password ("Login Credentials") provided to you in order to access the platform. You shall be responsible for all the activities that occur using the provided credentials through your account.
              </p>
              <p className="text-gray-700">
                You are required to notify us immediately in case of possible compromise of your login credentials safety and/or your login credentials have been used without your permission so we can act accordingly and take the required actions as soon as possible.
              </p>
            </div>
          </div>

          {/* Payment & Subscription Policies */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-indigo-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
                Payment & Subscription
              </h2>
            </div>
            
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-100">
                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-full flex items-center justify-center text-sm">9</span>
                  Terms For Renewal
                </h3>
                <p className="text-gray-700">
                  Your subscription to services or access to any paid service will commence on the date you first purchased the services and shall continue till the ending period of your subscription unless you have earlier terminated or extended. If your service is ongoing, the terms of renewal will be automatically processed for a successive period equal to the duration of your obtained subscription.
                </p>
              </div>

              <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 border border-purple-100">
                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-full flex items-center justify-center text-sm">11</span>
                  Payment Policy
                </h3>
                <p className="text-gray-700">
                  You shall pay all the charges associated with your account in accordance with the subscription charges and billing terms in effect at the time of your subscription. You shall be responsible for any and all use, sales, or any other taxes resulting from your use of any deliverables or services provided.
                </p>
              </div>

              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
                <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                  <span className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-full flex items-center justify-center text-sm">12</span>
                  Subscription Policy
                </h3>
                <p className="text-gray-700">
                  We allow users to use our online platform for a trial period. After completion of the free trial, we charge automatically from your card as per the plan you selected. All our plans are automatically renewed until you cancel them. A plan cancellation request can be done online directly or by raising a ticket. We use third-party services for payment processing such as PayPal or Stripe Payment Gateway. We do not store your card details. All Payments are safe and secure.
                </p>
              </div>
            </div>
          </div>

          {/* Standards of User Conduct */}
          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">14</span>
              </div>
              <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 bg-clip-text text-transparent">
                Standards Of User Conduct
              </h2>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 border border-purple-100">
              <p className="text-gray-700 mb-4">
                Users are required to abide by the following conditions in using the website to not:
              </p>
              <ul className="space-y-2">
                {[
                  'Post any content that is offensive, unlawful, abusive, harassing, defamatory, or threatening',
                  'Sell or promote products or services at an unlawful location',
                  'Introduce viruses, worms, Trojan Horse or any other harmful code',
                  'Display material that exploits children under the age of 18 years',
                  'Harass or embarrass another participant or user',
                  'Impersonate any person or entity',
                  'Violate any applicable local, state, national or international law',
                  'Infringe any copyright, patent, trademark, or intellectual property right',
                  'Invade the privacy or violate any personal or proprietary right'
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-purple-600 to-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Additional Terms */}
          <div className="mb-12 space-y-6">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-full flex items-center justify-center text-sm">15</span>
                Third-Party Website Links
              </h3>
              <p className="text-gray-700">
                This website may contain links to websites that are not directly connected to our services. These links are provided to the users for convenience. We are not responsible for any kind of content found on third-party websites. Links to any third-party website do not imply that we endorse or accept any responsibility for the content or the use of the third-party website(s).
              </p>
            </div>

            <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl p-6 border border-indigo-100">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-8 h-8 bg-gradient-to-br from-indigo-600 to-purple-600 text-white rounded-full flex items-center justify-center text-sm">18</span>
                Indemnify
              </h3>
              <p className="text-gray-700">
                You agree to indemnify, defend, and hold us and all our associates harmless from any claims, losses, liability, damages and/or costs due to your use of the website and services, violation of these terms and conditions, or infringement of any intellectual property or another right of any individual person or entity.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-xl p-6 border border-purple-100">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-8 h-8 bg-gradient-to-br from-purple-600 to-blue-600 text-white rounded-full flex items-center justify-center text-sm">19</span>
                Prohibition On Export
              </h3>
              <p className="text-gray-700">
                You agree that you will not further export, resell or transfer any information, data, or services provided to you. We prohibit the export of our software and data to particular individuals, regions, and foreign states. You agree to implement and maintain proper procedures to prevent unauthorized access to our data and/or services.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
              <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-2">
                <span className="w-8 h-8 bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-full flex items-center justify-center text-sm">21</span>
                Entire Agreement Acceptance
              </h3>
              <p className="text-gray-700">
                These Terms and Conditions succeed all the previous communications, understandings, and/or any agreements of any nature between you and us, and these Terms and Conditions are the entire agreement between the parties relating to the subject matter herein.
              </p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 rounded-2xl p-8 text-white">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold">
                For Additional Information
              </h2>
            </div>
            <p className="text-blue-100 mb-6">
              If you have any questions or doubts about the rights and restrictions given above for using our Online Platform and Website, please go through our Privacy Policy or contact us.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="mailto:info@mexicotrade.com" 
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                Contact Us
              </a>
              <a 
                href="/privacy-policy" 
                className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-sm border-2 border-white text-white font-semibold rounded-lg hover:bg-white hover:text-blue-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
                Privacy Policy
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}

import React, { useEffect } from "react";

export function Privacy() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-[#fcfbfe] text-slate-800 pb-24">
      {/* 1. Header Banner matching Privacy polcy.png */}
      <section className="relative bg-gradient-to-b from-[#6b1187] via-[#581079] to-[#400d5a] text-white pt-36 pb-20 px-6 text-center overflow-hidden">
        <div 
          className="absolute inset-0 opacity-20 bg-cover bg-center pointer-events-none mix-blend-screen"
          style={{
            backgroundImage: `url("https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1920&q=80")`
          }}
        />

        <div className="max-w-4xl mx-auto relative z-10">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white lowercase">
            privacy policy
          </h1>
        </div>
      </section>

      {/* 2. Main Privacy Document Content */}
      <section className="max-w-4xl mx-auto px-6 pt-16">
        <div className="bg-white rounded-3xl p-8 sm:p-14 shadow-[0_8px_30px_rgba(0,0,0,0.06)] border border-slate-100 space-y-8 text-sm leading-relaxed text-slate-700">
          
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mb-4">
              PRIVACY NOTICE
            </h2>
            <p className="text-xs text-slate-500 font-semibold mb-4">Last updated: March 2025</p>
            <p>
              This privacy notice for <strong>Veloura</strong> (&ldquo;Company,&rdquo; &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), describes how and why we might collect, store, use, and/or share (&ldquo;process&rdquo;) your information when you use our services (&ldquo;Services&rdquo;), such as when you:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Visit our website or any website of ours that links to this privacy notice</li>
              <li>Download and use our web application, or any other application of ours that links to this privacy notice</li>
              <li>Engage with us in other related ways — including any sales, marketing, or event ticket registrations</li>
            </ul>
          </div>

          <p>
            Questions or concerns? Reading this privacy notice will help you understand your privacy rights and choices. If you do not agree with our policies and practices, please do not use our Services. If you still have any questions or concerns, please contact us at <strong>privacy@veloura.events</strong>.
          </p>

          <div className="space-y-4 pt-4 border-t border-slate-100">
            <h3 className="text-base font-extrabold text-slate-900 tracking-wide">
              SUMMARY OF KEY POINTS
            </h3>
            <p>
              This summary provides key points from our privacy notice, but you can find out more details about any of these topics below:
            </p>

            <div className="space-y-4 text-xs sm:text-sm">
              <div>
                <p className="font-bold text-slate-900">What personal information do we process?</p>
                <p className="text-slate-600 mt-1">
                  When you visit, use, or navigate our Services, we may process personal information depending on how you interact with Veloura and the Services, the choices you make, and the products and features you use (such as your name, email address, phone number, and event booking records).
                </p>
              </div>

              <div>
                <p className="font-bold text-slate-900">Do we process any sensitive personal information?</p>
                <p className="text-slate-600 mt-1">
                  We do not process sensitive personal information unless explicitly required with your direct consent.
                </p>
              </div>

              <div>
                <p className="font-bold text-slate-900">Do you receive any information from third parties?</p>
                <p className="text-slate-600 mt-1">
                  We may receive information from verified event organizers, payment gateways, and social media authentication platforms.
                </p>
              </div>

              <div>
                <p className="font-bold text-slate-900">How do you process my information?</p>
                <p className="text-slate-600 mt-1">
                  We process your information to provide, improve, and administer our Services, communicate with you, for security and fraud prevention, and to comply with law.
                </p>
              </div>

              <div>
                <p className="font-bold text-slate-900">In what situations and with which types of parties do we share personal information?</p>
                <p className="text-slate-600 mt-1">
                  We may share information with verified event organizers solely for ticketing pass validation, QR check-ins, and venue safety protocols.
                </p>
              </div>

              <div>
                <p className="font-bold text-slate-900">How do we keep your information safe?</p>
                <p className="text-slate-600 mt-1">
                  We have organizational and technical processes and procedures in place to protect your personal information with modern encryption.
                </p>
              </div>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}

export function Terms() {
  return <Privacy />;
}

export function RefundPolicy() {
  return <Privacy />;
}

export default Privacy;

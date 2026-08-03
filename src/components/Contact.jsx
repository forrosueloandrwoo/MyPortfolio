import React from 'react';
import { Prompt } from './SectionHead.jsx';

const inputCls = "w-full bg-bg border border-line text-ink px-[13px] py-3 rounded-md font-mono text-[13px] focus:outline-none focus:border-b2";
const labelCls = "font-mono text-[11px] text-inkdim block";

export default function Contact() {
  const handleSubmit = () => {
    alert('Placeholder form — connect this to a form service or backend to make it live.');
  };

  return (
    <section className="scroll-mt-[84px] py-[110px] max-md:py-[72px]" id="contact">
      <div className="bg-panel border border-line rounded-md p-14 max-md:p-[22px] grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <Prompt>contact --new</Prompt>
          <h2 className="text-[clamp(24px,3.2vw,30px)] text-ink lowercase font-mono font-bold">let's build something</h2>
          <p className="text-inkdim mt-3.5 max-w-[400px] text-[14.5px]">
            Open for new freelance work — web apps, APIs, fixes, or a full build. Tell me what you're making.
          </p>
          <div className="mt-[22px]">
            <div className="font-mono text-[11px] text-b2 lowercase">email</div>
            <div className="text-[15px] font-medium mt-1">04kurt.f@gmail.com</div>
          </div>
          <div className="mt-[22px]">
            <div className="font-mono text-[11px] text-b2 lowercase">phone</div>
            <div className="text-[15px] font-medium mt-1">0966 625 7990</div>
          </div>
          <div className="mt-[22px]">
            <div className="font-mono text-[11px] text-b2 lowercase">location</div>
            <div className="text-[15px] font-medium mt-1">Mandaue City, Cebu, PH</div>
          </div>
          <ul className="list-none p-0 mt-[30px] space-y-2">
            <li className="text-inkdim text-[13.5px] flex gap-2.5 before:content-['>'] before:text-b2 before:font-mono">Clear updates, no radio silence</li>
            <li className="text-inkdim text-[13.5px] flex gap-2.5 before:content-['>'] before:text-b2 before:font-mono">Clean, documented code</li>
            <li className="text-inkdim text-[13.5px] flex gap-2.5 before:content-['>'] before:text-b2 before:font-mono">Short or long-term, either works</li>
          </ul>
        </div>

        <div className="flex flex-col gap-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className={labelCls} htmlFor="kf-name">your name</label>
              <input id="kf-name" className={`${inputCls} mt-2`} type="text" placeholder="Juan Dela Cruz" />
            </div>
            <div>
              <label className={labelCls} htmlFor="kf-email">your email</label>
              <input id="kf-email" className={`${inputCls} mt-2`} type="email" placeholder="you@example.com" />
            </div>
          </div>

          <div>
            <label className={labelCls} htmlFor="kf-type">project type</label>
            <select id="kf-type" className={`${inputCls} mt-2`} defaultValue="">
              <option value="" disabled>select one</option>
              <option>Web Application</option>
              <option>Website / Landing Page</option>
              <option>API Development</option>
              <option>Bug Fix / Maintenance</option>
              <option>Other</option>
            </select>
          </div>

          <div>
            <label className={labelCls} htmlFor="kf-budget">estimated budget</label>
            <select id="kf-budget" className={`${inputCls} mt-2`} defaultValue="">
              <option value="" disabled>select a range</option>
              <option>Below $200</option>
              <option>$200 - $500</option>
              <option>$500 - $1000</option>
              <option>$1000 - $3000</option>
              <option>Above $3000</option>
              <option>Not sure yet</option>
            </select>
          </div>

          <div>
            <label className={labelCls} htmlFor="kf-details">project details</label>
            <textarea id="kf-details" className={`${inputCls} mt-2 min-h-[100px] resize-y`} placeholder="Tell me a bit about what you're building..." />
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            className="self-start mt-1 inline-flex items-center gap-2 px-[22px] py-3 rounded-md font-mono font-semibold text-[13px] bg-b3 text-white border border-b3 transition hover:bg-b2 hover:shadow-[0_0_0_4px_rgba(91,141,239,0.35)]"
          >
            send_inquiry()
          </button>
        </div>
      </div>
    </section>
  );
}

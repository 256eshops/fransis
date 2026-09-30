import DataCollectionForm from "@/components/DataCollectionForm";
import { Show, SignInButton, SignUpButton } from "@clerk/nextjs";
import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <>
      {/* Top Navigation Anchor */}
      <header className="bg-[#041329]/80 backdrop-blur-xl fixed top-0 w-full z-50 flex justify-between items-center px-6 h-16 bg-gradient-to-b from-[#0d1c32] to-transparent">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-surface-container-highest border border-outline-variant flex items-center justify-center overflow-hidden relative">
            <Image 
              alt="Investigator Profile" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxOSDZHHBauGNNDaEBIURYJ9amCeXap3bXVYdUNdZwSglucGm5S7OpwktYWBVeGAkMX6-3_FWix0tMA41iD_xN0taYSVIH4Fn6EnaX7k6ua4eD-XfXrwnPRBtxefVNKqPoennH2uuf1qqqp_07St0I6aG8X0m3vlMkv1PRXSk5JMRm48tzcD0dRQd2EGM5JyFB5F5d-sXweO-bYHYHHXs_v2d_Xice7hGtJHnjq5oTBcdRbGEXSVWox_t51ER2UAao48fQ4HEX1yoN"
              fill
              referrerPolicy="no-referrer"
              className="object-cover"
            />
          </div>
          <span className="text-lg font-black tracking-widest text-[#e7ecff] font-manrope">INVESTIGATOR</span>
        </div>
        <div className="flex items-center gap-4">
          <Link href="/data" className="text-cyan-400 hover:opacity-80 transition-opacity active:scale-95 duration-150 flex items-center gap-1">
            <span className="material-symbols-outlined text-sm">database</span>
            <span className="text-xs font-bold tracking-widest uppercase hidden sm:inline">Data</span>
          </Link>
        </div>
      </header>

      <main className="pt-24 pb-32 px-6 max-w-4xl mx-auto">
        <Show when="signed-out">
          <section className="mx-auto mt-12 max-w-xl rounded-[2rem] border border-cyan-300/20 bg-[#071a32]/95 p-8 text-center shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:p-10">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/30 bg-cyan-300/10 text-cyan-300">
              <span className="material-symbols-outlined text-3xl" aria-hidden="true">shield_person</span>
            </div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.25em] text-cyan-300">Secure data collection</p>
            <h1 className="mb-4 text-3xl font-extrabold tracking-tight text-[#e7ecff] sm:text-4xl">Sign in before starting an interview</h1>
            <p className="mx-auto mb-8 max-w-md text-sm leading-6 text-[#bac9cc] sm:text-base">
              Every submission is securely attributed to your account and recorded with a UTC audit timestamp for accountable fieldwork.
            </p>
            <div className="flex flex-col justify-center gap-3 sm:flex-row">
              <SignInButton mode="modal">
                <button type="button" className="rounded-xl bg-gradient-to-br from-[#00e5ff] to-[#00b8cc] px-7 py-3 text-sm font-extrabold uppercase tracking-widest text-[#041329] shadow-[0_0_20px_rgba(0,229,255,0.3)] transition hover:brightness-110">
                  Sign in
                </button>
              </SignInButton>
              <SignUpButton mode="modal">
                <button type="button" className="rounded-xl border border-white/15 bg-white/5 px-7 py-3 text-sm font-bold uppercase tracking-widest text-[#e7ecff] transition hover:bg-white/10">
                  Create account
                </button>
              </SignUpButton>
            </div>
          </section>
        </Show>
        <Show when="signed-in">
          <DataCollectionForm />
        </Show>
      </main>
    </>
  );
}

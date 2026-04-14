import DataCollectionForm from "@/components/DataCollectionForm";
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
        <DataCollectionForm />
      </main>
    </>
  );
}

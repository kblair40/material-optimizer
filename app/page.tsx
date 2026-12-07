import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { DetailedOutput } from "@/components/panels/detailed-output";
import { Inputs } from "@/components/panels/inputs";
import { VisualizedCuts } from "@/components/panels/visualized-cuts";

import { CutInputProvider } from "@/store/CutInputContext";

export default function Home() {
  return (
    <>
      <Navbar />

      <main className="flex min-h-0 flex-1 flex-col md:overflow-hidden">
        <div className="flex min-h-0 flex-1 flex-col md:flex-row">
          <CutInputProvider>
            <div className="w-full shrink-0 md:w-fit md:max-w-fit md:overflow-y-auto">
            {/* <div className="w-full shrink-0 md:w-71.5 md:min-w-71.5 md:overflow-y-auto"> */}
              <Inputs />
            </div>

            <div className="flex min-h-0 flex-1 flex-col md:overflow-y-auto lg:flex-row lg:overflow-hidden">
              <div className="flex min-h-0 flex-1 flex-col lg:overflow-y-auto">
                <VisualizedCuts />
              </div>

              <div className="w-full shrink-0 border-t border-border lg:w-80 lg:min-w-[320px] lg:border-t-0 lg:border-l lg:overflow-y-auto">
                <DetailedOutput />
              </div>
            </div>
          </CutInputProvider>
        </div>
      </main>

      <Footer />
    </>
  );
}

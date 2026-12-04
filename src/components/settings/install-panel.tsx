import { Check, Download, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { Panel } from "@/components/kit/panel";
import { Button } from "@/components/ui/button";
import { useInstallPrompt } from "@/lib/pwa";

/** Install the app on a Mac or an Android/iOS phone, with the right next step. */
export function InstallPanel() {
  const { canInstall, installed, install, hint } = useInstallPrompt();

  return (
    <Panel title="Our little app" icon={<Smartphone className="h-3.5 w-3.5 text-sage" aria-hidden />}>
      <div className="flex items-start gap-2.5">
        <img
          src={`${import.meta.env.BASE_URL}icons/icon-192.png`}
          alt="Our Little Universe app icon"
          width={44}
          height={44}
          className="h-11 w-11 shrink-0 rounded-2xl border border-border/60 shadow-sm"
        />
        <p className="text-[0.66rem] leading-snug text-muted-foreground">
          Keep the universe on your dock and home screen — it opens full screen, keeps its own icon, and
          remembers the last page you were on.
        </p>
      </div>

      {installed ? (
        <div className="mt-2 flex items-center gap-1.5 rounded-xl bg-sage-soft px-2.5 py-1.5 text-[0.64rem] font-semibold text-sage">
          <Check className="h-3.5 w-3.5" aria-hidden /> Already installed on this device
        </div>
      ) : (
        <Button
          size="sm"
          variant="outline"
          className="mt-2 w-full"
          onClick={async () => {
            if (!canInstall) {
              toast("Add it from your browser", { description: hint });
              return;
            }
            const accepted = await install();
            if (accepted) toast("Installed — your universe has its own icon now");
          }}
        >
          <Download className="h-3 w-3" /> Install app
        </Button>
      )}

      <p className="mt-1.5 text-[0.58rem] leading-snug text-muted-foreground">{hint}</p>
    </Panel>
  );
}

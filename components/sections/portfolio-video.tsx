"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import type { PortfolioProject, PortfolioVideo } from "@/lib/site-data";
import { cn } from "@/lib/utils";

export function videoThumbnail(video: PortfolioVideo): string | undefined {
  // Instagram offers no public thumbnail URL, so those cards fall back to the gradient.
  return video.platform === "youtube" ? `https://i.ytimg.com/vi/${video.id}/hqdefault.jpg` : undefined;
}

function videoEmbedUrl(video: PortfolioVideo): string {
  if (video.platform === "youtube") {
    return `https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&playsinline=1&modestbranding=1`;
  }
  return `https://www.instagram.com/reel/${video.id}/embed`;
}

type VideoDialogProps = {
  project: PortfolioProject | null;
  onClose: () => void;
};

export function VideoDialog({ project, onClose }: VideoDialogProps) {
  const video = project?.video;
  const vertical = video?.orientation === "vertical";

  return (
    <Dialog.Root open={Boolean(video)} onOpenChange={(open) => !open && onClose()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[90] bg-black/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          data-lenis-prevent
          className={cn(
            "fixed left-1/2 top-1/2 z-[91] -translate-x-1/2 -translate-y-1/2 outline-none",
            // Leave room above the frame for the close button on short screens.
            vertical
              ? "aspect-[9/16] h-[min(calc(100dvh-8rem),820px,calc(92vw*16/9))]"
              : "aspect-video w-[min(92vw,1040px,calc((100dvh-8rem)*16/9))]"
          )}
        >
          <Dialog.Title className="sr-only">{project?.title ?? "Video"}</Dialog.Title>
          <Dialog.Description className="sr-only">{project?.description}</Dialog.Description>
          {video && (
            <iframe
              key={video.id}
              src={videoEmbedUrl(video)}
              title={project?.title}
              className="h-full w-full rounded-2xl border border-white/10 bg-black shadow-[0_30px_120px_rgba(0,0,0,.6)]"
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          )}
          <Dialog.Close
            className="absolute -top-12 right-0 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition hover:bg-white/20"
            aria-label="Close video"
          >
            <X className="h-5 w-5" />
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

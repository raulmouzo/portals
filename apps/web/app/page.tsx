import { ArrowRight } from "lucide-react"
import Link from "next/link"

import { Button } from "@workspace/ui/components/button"

import { Plasma } from "@/components/plasma"
import { GithubIcon } from "@/components/simple-icons/github"

export default function Page() {
  return (
    <div className="dark flex min-h-screen items-center justify-center overflow-hidden bg-background text-foreground">
      <div className="absolute inset-0 z-0 h-full w-full">
        <Plasma
          color="#5d0ec0"
          speed={0.4}
          direction="pingpong"
          scale={1.7}
          opacity={0.1}
          mouseInteractive={false}
        />
      </div>
      <div className="relative z-10 flex flex-col items-center justify-center gap-6 py-16">
        <div className="mx-auto flex max-w-2xl flex-col items-center gap-6 px-6 text-center">
          <span className="rounded-full border border-border px-3 py-1 text-xs font-medium tracking-wide text-muted-foreground uppercase">
            Portals
          </span>

          <h1 className="font-heading text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl">
            This is where it all begins
          </h1>

          <p className="max-w-md text-balance text-muted-foreground">
            The easiest way to deploy an image
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <Button
              size="lg"
              nativeButton={false}
              render={
                <Link
                  href="https://github.com/raulmouzo/portals"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              <GithubIcon className="size-4" />
              View on GitHub
              <ArrowRight />
            </Button>
            <Button
              size="lg"
              variant="outline"
              nativeButton={false}
              render={
                <Link
                  href="https://github.com/raulmouzo/portals#readme"
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              Read the docs
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

"use client";

import { Container } from "@/components/ui";
import { site } from "@/lib/site";

/**
 * The on-device flow that used to live here as a step-through now lives on the
 * product&rsquo;s own site, so this section is just the honest pointer rather than
 * a Shikshak Sahayak demo.
 */
export function PipelineInteractive() {
  return (
    <Container>
      <div className="grid gap-12 md:grid-cols-[0.8fr_1.2fr] md:gap-20">
        <div>
          <h2 className="max-w-[14ch] text-display-lg text-balance text-fg">
            A pointer, not a demo.
          </h2>
          <p className="mt-6 max-w-[48ch] text-body text-fg-secondary">
            The classroom-level detail &mdash; the device, the room and the sync &mdash; lives on the product&rsquo;s own site.
            This page is Veridic&rsquo;s page about it, not the product&rsquo;s.
          </p>
        </div>

        <div>
          <a
            href={site.product.url}
            target="_blank"
            rel="noreferrer noopener"
            className="inline-flex items-center gap-2.5 border border-hair-strong rounded-[10px] px-6 py-3 font-sans text-[15px] font-medium text-fg transition-colors duration-[var(--dur-hover)] ease-enter can-hover:hover:border-accent can-hover:hover:bg-accent-wash can-hover:hover:text-accent-deep"
          >
            The product&rsquo;s own site
            <span aria-hidden="true" className="transition-transform duration-[var(--dur-hover)] ease-enter can-hover:hover:translate-x-1">
              &arr;
            </span>
          </a>
        </div>
      </div>
    </Container>
  );
}

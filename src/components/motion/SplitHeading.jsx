'use client';

import { motion } from 'motion/react';

import { cn } from '@/lib/utils';

const EASE = [0.22, 1, 0.36, 1];

// "Run your {admissions funnel} in one place" -> words in {braces} become
// the serif italic gradient accent. Each word rises out of a mask.
function parse(text) {
  const out = [];
  const re = /\{([^}]+)\}|([^\s{]+)/g;
  let m;
  while ((m = re.exec(text))) {
    // "tight" = no space before this token (e.g. a comma right after an accent word)
    const tight = m.index > 0 && !/\s/.test(text[m.index - 1]) && out.length > 0;
    if (m[1]) m[1].split(/\s+/).forEach((w, i) => out.push({ word: w, accent: true, tight: i === 0 && tight }));
    else out.push({ word: m[2], accent: false, tight });
  }
  return out;
}

export function SplitHeading({
  text,
  as: Tag = 'h2',
  className,
  accentClassName = 'text-gradient',
  delay = 0,
  stagger = 0.055,
  once = true,
  amount = 0.5,
}) {
  const words = parse(text);
  const plain = words.map((w, i) => (i && !w.tight ? ' ' : '') + w.word).join('');

  return (
    <Tag className={cn('font-display', className)} aria-label={plain}>
      <motion.span
        aria-hidden="true"
        className="inline"
        initial="hidden"
        whileInView="visible"
        viewport={{ once, amount }}
        transition={{ staggerChildren: stagger, delayChildren: delay }}
      >
        {words.map((w, i) => (
          <span
            key={`${w.word}-${i}`}
            className={cn(
              'inline-block overflow-hidden pt-[0.08em] pb-[0.18em] -mb-[0.18em] align-bottom',
              // Room for the italic overhang inside the reveal mask, given back with a
              // negative margin so the following word or comma keeps its normal spacing.
              // Serif italic descenders (g, y, p) drop lower and sweep left of Sora's, so the mask
              // gets extra room below and on the left, cancelled by equal negative margins.
              w.accent && 'pl-[0.14em] -ml-[0.14em] pr-[0.1em] -mr-[0.1em] pb-[0.42em] -mb-[0.42em]',
            )}
          >
            <motion.span
              className={cn(
                'inline-block will-change-transform',
                // Instrument Serif has a much smaller x-height than Sora, so the accent is
                // scaled up to read at the same visual size as the surrounding words.
                w.accent &&
                  cn(
                    // The gradient is painted with background-clip: text, which only fills the
                    // element box. Padding (cancelled by negative margin) grows that box so
                    // descenders and the italic overhang are fully coloured instead of cut off.
                    'font-serif text-[1.16em] leading-[0.9] font-normal italic tracking-normal pt-[0.1em] pb-[0.32em] pl-[0.14em] pr-[0.12em] -mt-[0.1em] -mb-[0.32em] -ml-[0.14em] -mr-[0.12em]',
                    accentClassName,
                  ),
              )}
              variants={{
                hidden: { y: '115%', rotate: 5, opacity: 0 },
                visible: { y: '0%', rotate: 0, opacity: 1, transition: { duration: 0.85, ease: EASE } },
              }}
            >
              {w.word}
            </motion.span>
            {i < words.length - 1 && !words[i + 1].tight ? '\u00A0' : ''}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

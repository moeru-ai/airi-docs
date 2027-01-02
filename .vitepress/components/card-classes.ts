// @unocss-include: class lists outside SFCs must be scanned by UnoCSS.

/** Surfaces a card can sit on. */
export type CardSurface = 'soft' | 'panel'

export const cardRootClasses = [
  'flex',
  'flex-col',
  'gap-2',
  'h-full',
  'pt-4',
  'px-[1.125rem]',
  'pb-[1.125rem]',
  'rounded-[0.875rem]',
  'text-inherit',
  'no-underline',
  '[outline:2px_solid_transparent]',
  'outline-offset-0',
  '[transition:background-color_0.2s_ease,outline-color_0.15s_ease,outline-offset_0.15s_ease]',
  'motion-reduce:transition-none',
]

export const cardSurfaceClasses: Record<CardSurface, { rest: string[], link: string[] }> = {
  soft: {
    rest: [
      'bg-secondary/85',
      'dark:bg-secondary/55',
    ],
    link: [
      'hover:bg-[hsl(var(--primary)/0.1)]',
      'focus-visible:bg-[hsl(var(--primary)/0.1)]',
      'dark:hover:bg-[hsl(var(--primary)/0.14)]',
      'dark:focus-visible:bg-[hsl(var(--primary)/0.14)]',
      'hover:[outline-color:hsl(var(--primary)/0.45)]',
      'hover:outline-offset-2',
    ],
  },
  panel: {
    rest: [
      'bg-background',
      'dark:bg-[hsl(var(--foreground)/0.07)]',
    ],
    link: [
      'hover:bg-[color-mix(in_srgb,hsl(var(--primary))_6%,hsl(var(--background)))]',
      'focus-visible:bg-[color-mix(in_srgb,hsl(var(--primary))_6%,hsl(var(--background)))]',
      'dark:hover:bg-[hsl(var(--primary)/0.14)]',
      'dark:focus-visible:bg-[hsl(var(--primary)/0.14)]',
      'hover:[outline-color:hsl(var(--primary)/0.45)]',
      'hover:outline-offset-2',
    ],
  },
}

export const cardHeadClasses = [
  'flex',
  'items-start',
  'gap-2.5',
]

export function cardTitleClasses(isLink: boolean) {
  return [
    'flex-1',
    'min-w-0',
    'font-semibold',
    'text-[0.96875rem]',
    'leading-[1.375rem]',
    'text-foreground',
    '[transition:color_0.2s_ease]',
    'motion-reduce:transition-none',
    ...isLink
      ? [
          'group-hover/card:text-primary',
          'group-focus-visible/card:text-primary',
        ]
      : [],
  ]
}

export function cardBadgeClasses(index: number, inTitle: boolean) {
  return [
    'inline-block',
    'px-[0.4375rem]',
    'rounded-full',
    'text-[0.6875rem]',
    'font-semibold',
    'leading-5',
    'align-[0.0625rem]',
    inTitle ? 'ml-1.5' : '',
    ...index === 0
      ? [
          'bg-[hsl(var(--primary)/0.14)]',
          'text-primary',
        ]
      : [
          'bg-muted',
          'text-muted-foreground',
        ],
  ]
}

export function cardArrowClasses(isExternal: boolean) {
  return [
    isExternal ? 'i-lucide-arrow-up-right' : 'i-lucide-arrow-right',
    'flex-none',
    'mt-[0.1875rem]',
    'text-[1rem]',
    'text-muted-foreground/70',
    '[transition:transform_0.2s_ease,color_0.2s_ease]',
    'motion-reduce:transition-none',
    'group-hover/card:text-primary',
    'group-focus-visible/card:text-primary',
    'motion-safe:group-hover/card:translate-x-[3px]',
    'motion-safe:group-focus-visible/card:translate-x-[3px]',
  ]
}

export const cardKindClasses = [
  'flex',
  'flex-wrap',
  'items-center',
  'gap-x-1.5',
  'gap-y-1',
  'text-[0.78125rem]',
  'leading-[1.3]',
  'text-muted-foreground',
]

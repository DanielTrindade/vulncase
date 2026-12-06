import { cn } from '@/lib/utils'

export function Marca({ className }: { className?: string }) {
  return (
    <span className={cn('inline-flex items-center gap-2.5 text-lg font-bold', className)}>
      <span aria-hidden className="flex flex-col gap-[3px]">
        <span className="h-[5px] w-6 rounded-full bg-sev-critica" />
        <span className="h-[5px] w-[18px] rounded-full bg-sev-alta" />
        <span className="h-[5px] w-3 rounded-full bg-sev-media" />
      </span>
      VulnCase
    </span>
  )
}

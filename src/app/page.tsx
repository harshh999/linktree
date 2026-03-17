'use client'

import { useState, useSyncExternalStore } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Utensils,
  Building2,
  Shirt,
  Dumbbell,
  ChevronDown,
  ExternalLink,
  Briefcase,
  Armchair,
  Lamp,
  GraduationCap,
  Sparkles,
  Scissors,
  Bed,
} from 'lucide-react'
import { showcaseData, type Category, type LinkItem } from '@/lib/showcase-data'
import { cn } from '@/lib/utils'

const iconMap: Record<string, React.ReactNode> = {
  utensils: <Utensils className="w-5 h-5" />,
  building: <Building2 className="w-5 h-5" />,
  shirt: <Shirt className="w-5 h-5" />,
  dumbbell: <Dumbbell className="w-5 h-5" />,
  briefcase: <Briefcase className="w-5 h-5" />,
  sofa: <Armchair className="w-5 h-5" />,
  lamp: <Lamp className="w-5 h-5" />,
  graduationCap: <GraduationCap className="w-5 h-5" />,
  sparkles: <Sparkles className="w-5 h-5" />,
  scissors: <Scissors className="w-5 h-5" />,
  bed: <Bed className="w-5 h-5" />,
}

function getFaviconUrl(url: string): string {
  try {
    const domain = new URL(url).hostname
    return `https://www.google.com/s2/favicons?domain=${domain}&sz=64`
  } catch {
    return ''
  }
}

function LinkCard({ link, index }: { link: LinkItem; index: number }) {
  const faviconUrl = getFaviconUrl(link.url)

  return (
    <motion.a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{
        duration: 0.4,
        delay: index * 0.08,
        ease: [0.25, 0.4, 0.25, 1]
      }}
      whileHover={{
        y: -4,
        transition: { duration: 0.2, ease: 'easeOut' }
      }}
      className="group relative flex flex-col p-6 bg-[#FDF6EE] rounded-2xl border border-[#E8DFD3]/80 
                 shadow-[0_2px_8px_-2px_rgba(60,47,47,0.04),0_4px_20px_-4px_rgba(60,47,47,0.06)]
                 hover:shadow-[0_8px_24px_-8px_rgba(60,47,47,0.08),0_12px_32px_-12px_rgba(60,47,47,0.1)]
                 hover:border-[#D4C4B0]/70 cursor-pointer transition-all duration-300 ease-out"
    >
      {/* Subtle accent line on hover */}
      <div className="absolute top-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-[#8B7355]/0 
                      group-hover:via-[#8B7355]/50 to-transparent transition-all duration-300 rounded-full" />
      
      <div className="flex items-start gap-4 mb-4">
        <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-[#FDF6EE] to-[#F5EBE0] 
                        flex items-center justify-center shadow-sm border border-[#E0D5C8]">
          {faviconUrl ? (
            <img
              src={faviconUrl}
              alt={`${link.name} favicon`}
              className="w-7 h-7 rounded-md"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
            />
          ) : (
            <ExternalLink className="w-5 h-5 text-[#6B5D4D]" />
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          <h4 className="text-lg font-semibold text-[#3C2F2F] tracking-tight group-hover:text-[#5A4A3A] 
                         transition-colors duration-200 truncate">
            {link.name}
          </h4>
          <p className="text-sm text-[#8B7B6B] mt-0.5 truncate">
            {new URL(link.url).hostname.replace('www.', '')}
          </p>
        </div>
      </div>
      
      <div className="flex flex-wrap gap-2 mt-auto">
        {link.keywords.map((keyword, i) => (
          <span
            key={i}
            className="px-3 py-1.5 text-xs font-medium text-[#6B5D4D] bg-[#FDF6EE]/70 rounded-full
                       border border-[#E5D9CB] group-hover:bg-[#EDE3D5] group-hover:text-[#5A4A3A]
                       transition-all duration-200"
          >
            {keyword}
          </span>
        ))}
      </div>
      
      {/* External link indicator */}
      <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <ExternalLink className="w-4 h-4 text-[#8B7355]" />
      </div>
    </motion.a>
  )
}

function CategorySection({
  category,
  isOpen,
  onToggle,
  index
}: {
  category: Category
  isOpen: boolean
  onToggle: () => void
  index: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.5,
        delay: index * 0.1,
        ease: [0.25, 0.4, 0.25, 1]
      }}
      className="mb-4"
    >
      <button
        onClick={onToggle}
        className="w-full text-left group"
      >
        <div className={cn(
          "relative flex items-center justify-between p-6 rounded-2xl",
          "bg-gradient-to-br from-[#FDF8F3] via-[#FAF5EE] to-[#F7F2EA]",
          "border border-[#E5D9CB]/80 shadow-[0_2px_8px_-4px_rgba(60,47,47,0.05),0_4px_16px_-8px_rgba(60,47,47,0.08)]",
          "hover:shadow-[0_4px_16px_-8px_rgba(60,47,47,0.08),0_8px_24px_-12px_rgba(60,47,47,0.1)]",
          "hover:border-[#D8C8B5]",
          "transition-all duration-300 ease-out",
          isOpen && "border-[#C5B5A0] shadow-[0_4px_16px_-8px_rgba(60,47,47,0.1),0_8px_32px_-12px_rgba(60,47,47,0.12)]"
        )}>
          {/* Subtle gradient accent */}
          <div className={cn(
            "absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300",
            "bg-gradient-to-r from-[#8B7355]/5 via-transparent to-transparent",
            isOpen && "opacity-100"
          )} />
          
          <div className="flex items-center gap-4 relative z-10">
            <div className={cn(
              "w-12 h-12 rounded-xl flex items-center justify-center",
              "bg-gradient-to-br from-[#EDE3D5] to-[#E5D9CB]",
              "border border-[#D8C8B5]",
              "text-[#5A4A3A]",
              "group-hover:bg-gradient-to-br group-hover:from-[#E5D9CB] group-hover:to-[#DECDB8]",
              "transition-all duration-300",
              isOpen && "bg-gradient-to-br from-[#8B7355]/20 to-[#8B7355]/10 border-[#8B7355]/40 text-[#5A4A3A]"
            )}>
              {iconMap[category.icon]}
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-[#3C2F2F] tracking-tight">
                {category.name}
              </h3>
              <p className="text-sm text-[#8B7B6B] mt-0.5">
                {category.links.length} curated {category.links.length === 1 ? 'reference' : 'references'}
              </p>
            </div>
          </div>
          
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.4, 0.25, 1] }}
            className="relative z-10"
          >
            <ChevronDown className="w-5 h-5 text-[#8B7B6B]" />
          </motion.div>
        </div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.4, 0.25, 1] }}
            className="overflow-hidden"
          >
            <div className="pt-4">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.links.map((link, i) => (
                  <LinkCard key={link.url} link={link} index={i} />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// Hydration-safe mounted check
const emptySubscribe = () => () => {}
const getSnapshot = () => true
const getServerSnapshot = () => false

export default function Home() {
  const [openCategory, setOpenCategory] = useState<string | null>(null)
  const mounted = useSyncExternalStore(emptySubscribe, getSnapshot, getServerSnapshot)

  const handleCategoryToggle = (categoryName: string) => {
    setOpenCategory(prev => prev === categoryName ? null : categoryName)
  }

  if (!mounted) {
    return (
      <div className="min-h-screen flex flex-col bg-[#FDF6EE]">
        <div className="flex-1 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-[#C5B5A0] border-t-[#8B7355] rounded-full animate-spin" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FDF6EE]">
      {/* Subtle background texture overlay */}
      <div className="fixed inset-0 opacity-[0.015] pointer-events-none"
           style={{
             backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
           }} />
      
      {/* Header */}
      <header className="relative z-10 pt-12 pb-8 px-6 sm:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 0.4, 0.25, 1] }}
          className="max-w-6xl mx-auto"
        >
          <div className="flex items-center justify-center">
            <div className="relative">
              <h1 className="text-3xl sm:text-4xl font-semibold text-[#3C2F2F] tracking-tight">
                Lazlle <span className="text-[#8B7B6B]">&</span> Co
              </h1>
              <div className="absolute -bottom-2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C5B5A0] to-transparent" />
            </div>
          </div>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-center text-[#8B7B6B] text-sm mt-4 tracking-wide"
          >
            Curated Digital References
          </motion.p>
        </motion.div>
      </header>
      
      {/* Main Content */}
      <main className="flex-1 relative z-10 px-6 sm:px-8 lg:px-12 pb-8">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="space-y-3"
          >
            {showcaseData.map((category, index) => (
              <CategorySection
                key={category.name}
                category={category}
                isOpen={openCategory === category.name}
                onToggle={() => handleCategoryToggle(category.name)}
                index={index}
              />
            ))}
          </motion.div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="relative z-10 mt-auto">
        <div className="h-px bg-gradient-to-r from-transparent via-[#E0D5C8] to-transparent" />
        <div className="py-8 px-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="text-center"
          >
            <p className="text-sm text-[#8B7B6B] tracking-wide">
              Lazlle <span className="text-[#A08B6B]">&</span> Co
            </p>
            <p className="text-xs text-[#A09080] mt-2 tracking-wider uppercase">
              Premium Digital Curation
            </p>
          </motion.div>
        </div>
      </footer>
    </div>
  )
}

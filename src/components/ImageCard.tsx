'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils'

interface ImageItem {
  id: string
  originalName: string
  suggestedName: string
  altText: string
  status: 'pending' | 'processing' | 'completed' | 'error'
  previewUrl: string
  fileSize: number
  createdAt: string
  tags: string[]
}

interface ImageCardProps {
  item: ImageItem
  onDelete: () => void
  index: number
}

export function ImageCard({ item, onDelete, index }: ImageCardProps) {
  const [isCopied, setIsCopied] = useState(false)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleCopy = async (text: string) => {
    await navigator.clipboard.writeText(text)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
  }

  const handleDelete = () => {
    setIsDeleting(true)
    setTimeout(onDelete, 200)
  }

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i]
  }

  return (
    <div 
      className={cn(
        'group bg-white/5 backdrop-blur-lg border border-emerald-500/20 rounded-xl overflow-hidden transition-all duration-200',
        'hover:bg-white/10 hover:border-emerald-500/40',
        isDeleting && 'opacity-0 scale-95'
      )}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="relative aspect-video bg-black/20 overflow-hidden">
        <img 
          src={item.previewUrl} 
          alt={item.altText || 'Preview'}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-2 right-2 flex gap-2">
          <span className={cn(
            'px-2 py-1 rounded-full text-xs font-medium',
            item.status === 'completed' && 'bg-emerald-500/20 text-emerald-400',
            item.status === 'processing' && 'bg-amber-500/20 text-amber-400',
            item.status === 'error' && 'bg-red-500/20 text-red-400',
            item.status === 'pending' && 'bg-white/10 text-white/60'
          )}>
            {item.status}
          </span>
        </div>
        {item.status === 'processing' && (
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>
      
      <div className="p-4 space-y-3">
        <div>
          <p className="text-xs text-white/40 mb-1">Original</p>
          <p className="text-sm text-white/80 truncate font-medium">{item.originalName}</p>
          <p className="text-xs text-white/40">{formatFileSize(item.fileSize)}</p>
        </div>
        
        {item.status === 'completed' && (
          <>
            <div>
              <p className="text-xs text-white/40 mb-1">SEO Filename</p>
              <div className="flex items-center gap-2">
                <p className="text-sm text-emerald-400 truncate flex-1 font-mono">{item.suggestedName}</p>
                <button 
                  onClick={() => handleCopy(item.suggestedName)}
                  className="p-1 hover:bg-white/10 rounded transition-colors"
                  title="Copy filename"
                >
                  {isCopied ? (
                    <svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    <svg className="w-4 h-4 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  )}
                </button>
              </div>
            </div>
            
            <div>
              <p className="text-xs text-white/40 mb-1">Alt Text</p>
              <p className="text-sm text-white/90 leading-relaxed line-clamp-3">{item.altText}</p>
              <button 
                onClick={() => handleCopy(item.altText)}
                className="mt-2 text-xs text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                Copy alt text
              </button>
            </div>
            
            {item.tags.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {item.tags.map((tag, i) => (
                  <span key={i} className="px-2 py-0.5 bg-white/5 rounded text-xs text-white/60">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </>
        )}
        
        <div className="pt-2 flex justify-end">
          <button
            onClick={handleDelete}
            className="p-2 text-white/40 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-all"
            title="Remove"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
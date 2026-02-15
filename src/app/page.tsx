'use client'

import { useState, useEffect } from 'react'
import { ImageUploader } from '@/components/ImageUploader'
import { ImageCard } from '@/components/ImageCard'
import { Toast } from '@/components/Toast'
import { StatsCard } from '@/components/StatsCard'
import { askAI } from '@/lib/ai'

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

export default function Home() {
  const [activeTab, setActiveTab] = useState('home')
  const [items, setItems] = useState<ImageItem[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('date')
  const [toast, setToast] = useState<{message: string, type: 'success' | 'error'} | null>(null)
  const [darkMode, setDarkMode] = useState(false)
  const [userName, setUserName] = useState('Alex Rivera')
  const [formError, setFormError] = useState('')

  // Pre-populated realistic data
  useEffect(() => {
    const saved = localStorage.getItem('altTextImages')
    if (saved) {
      setItems(JSON.parse(saved))
    } else {
      setItems([
        {
          id: '1',
          originalName: 'IMG_4521.jpg',
          suggestedName: 'nike-air-max-90-white-sneakers-side-view.jpg',
          altText: 'White Nike Air Max 90 sneakers with mesh upper and visible air cushioning unit, displayed against a clean gray background showing the side profile with iconic wavy design lines in silver and black accents.',
          status: 'completed',
          previewUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop',
          fileSize: 2450000,
          createdAt: '2024-03-15T10:30:00Z',
          tags: ['footwear', 'product', 'white', 'sneakers']
        },
        {
          id: '2',
          originalName: 'coffee_mug_01.png',
          suggestedName: 'handmade-ceramic-coffee-mug-turquoise-glaze.jpg',
          altText: 'Artisan ceramic coffee mug with speckled turquoise glaze and raw clay rim, sitting on a wooden surface with soft morning light highlighting the textured surface and comfortable handle design.',
          status: 'completed',
          previewUrl: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&h=300&fit=crop',
          fileSize: 1890000,
          createdAt: '2024-03-14T16:45:00Z',
          tags: ['kitchen', 'ceramic', 'turquoise', 'handmade']
        },
        {
          id: '3',
          originalName: 'DSC00392.JPG',
          suggestedName: 'vintage-brown-leather-bifold-wallet-money-clip.jpg',
          altText: 'Distressed brown leather bifold wallet with visible stitching detail, partially open to reveal card slots and brass money clip, photographed on dark slate background emphasizing the rich patina texture.',
          status: 'completed',
          previewUrl: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=300&fit=crop',
          fileSize: 3200000,
          createdAt: '2024-03-13T09:15:00Z',
          tags: ['accessories', 'leather', 'brown', 'vintage']
        },
        {
          id: '4',
          originalName: 'headphones_final.jpg',
          suggestedName: 'wireless-noise-cancelling-headphones-matte-black.jpg',
          altText: 'Premium wireless over-ear headphones in matte black finish with memory foam ear cushions and metallic accents, featuring touch controls on the ear cup and plush headband padding for comfort.',
          status: 'completed',
          previewUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
          fileSize: 4100000,
          createdAt: '2024-03-12T14:20:00Z',
          tags: ['electronics', 'audio', 'black', 'wireless']
        },
        {
          id: '5',
          originalName: 'plant_photo.jpg',
          suggestedName: 'succulent-echeveria-terracotta-pot-windowsill.jpg',
          altText: 'Vibrant green echeveria succulent with rosy pink tips potted in weathered terracotta container, placed on white windowsill with natural sunlight creating soft shadows on the plump, waxy leaves.',
          status: 'completed',
          previewUrl: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=400&h=300&fit=crop',
          fileSize: 1560000,
          createdAt: '2024-03-11T11:00:00Z',
          tags: ['plants', 'succulent', 'green', 'home']
        },
        {
          id: '6',
          originalName: 'jacket_2024.jpg',
          suggestedName: 'vintage-denim-jacket-distressed-wash-blue.jpg',
          altText: 'Classic vintage-style denim jacket in medium wash blue with subtle distressing at the collar and pockets, featuring copper buttons and contrast stitching, displayed on hanger against white background.',
          status: 'completed',
          previewUrl: 'https://images.unsplash.com/photo-1523205771623-e0faa4d2813d?w=400&h=300&fit=crop',
          fileSize: 2890000,
          createdAt: '2024-03-10T13:30:00Z',
          tags: ['clothing', 'denim', 'blue', 'vintage']
        },
        {
          id: '7',
          originalName: 'bottle_shot.png',
          suggestedName: 'insulated-stainless-steel-water-bottle-teal.jpg',
          altText: 'Double-walled insulated water bottle in matte teal finish with powder coating, featuring leak-proof screw cap with carry loop and narrow mouth design, condensation-free exterior visible.',
          status: 'completed',
          previewUrl: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop',
          fileSize: 1980000,
          createdAt: '2024-03-09T10:45:00Z',
          tags: ['fitness', 'bottle', 'teal', 'outdoor']
        },
        {
          id: '8',
          originalName: 'laptop_desk.jpg',
          suggestedName: 'macbook-pro-laptop-minimalist-workspace-setup.jpg',
          altText: 'Silver MacBook Pro laptop open on clean white desk with wireless keyboard and mouse, accompanied by small potted plant and coffee cup, natural window light creating soft reflections on the screen.',
          status: 'completed',
          previewUrl: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop',
          fileSize: 3650000,
          createdAt: '2024-03-08T15:15:00Z',
          tags: ['tech', 'workspace', 'silver', 'minimalist']
        },
        {
          id: '9',
          originalName: 'yoga_mat.jpg',
          suggestedName: 'thick-exercise-yoga-mat-purple-non-slip-texture.jpg',
          altText: 'Extra thick purple yoga mat with textured non-slip surface and alignment lines, rolled partially to show cushioning depth, photographed on light wood floor with soft studio lighting.',
          status: 'completed',
          previewUrl: 'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&h=300&fit=crop',
          fileSize: 2230000,
          createdAt: '2024-03-07T08:30:00Z',
          tags: ['fitness', 'yoga', 'purple', 'wellness']
        },
        {
          id: '10',
          originalName: 'candles_group.jpg',
          suggestedName: 'hand-poured-soy-candles-glass-jars-lavender-scent.jpg',
          altText: 'Set of three hand-poured soy candles in amber glass jars with cotton wicks, featuring dried lavender sprigs and botanical elements on the surface, arranged on marble tray with soft ambient lighting.',
          status: 'completed',
          previewUrl: 'https://images.unsplash.com/photo-1603006905003-be475563bc59?w=400&h=300&fit=crop',
          fileSize: 2780000,
          createdAt: '2024-03-06T12:00:00Z',
          tags: ['home', 'candles', 'amber', 'relaxation']
        },
        {
          id: '11',
          originalName: 'keyboard_rgb.jpg',
          suggestedName: 'mechanical-gaming-keyboard-rgb-backlit-switches.jpg',
          altText: 'Compact mechanical gaming keyboard with RGB backlighting showing rainbow color wave effect, featuring tactile brown switches and double-shot PBT keycaps with floating key design on black aluminum frame.',
          status: 'completed',
          previewUrl: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=400&h=300&fit=crop',
          fileSize: 3120000,
          createdAt: '2024-03-05T16:30:00Z',
          tags: ['tech', 'gaming', 'rgb', 'black']
        },
        {
          id: '12',
          originalName: 'backpack_outdoor.jpg',
          suggestedName: 'canvas-travel-backpack-beige-leather-straps.jpg',
          altText: 'Durable canvas travel backpack in natural beige color with genuine leather straps and brass buckles, featuring multiple exterior pockets and padded laptop compartment, photographed against concrete wall.',
          status: 'completed',
          previewUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=300&fit=crop',
          fileSize: 2450000,
          createdAt: '2024-03-04T09:45:00Z',
          tags: ['travel', 'bag', 'beige', 'canvas']
        },
        {
          id: '13',
          originalName: 'watch_fitness.jpg',
          suggestedName: 'smart-fitness-watch-black-silicone-band-display.jpg',
          altText: 'Modern smart fitness watch with rectangular AMOLED display showing heart rate and step count, featuring black silicone sport band and aluminum case in midnight black finish with digital crown navigation.',
          status: 'completed',
          previewUrl: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop',
          fileSize: 1890000,
          createdAt: '2024-03-03T14:15:00Z',
          tags: ['tech', 'wearable', 'black', 'fitness']
        },
        {
          id: '14',
          originalName: 'tshirt_organic.jpg',
          suggestedName: 'organic-cotton-tshirt-white-crew-neck-classic.jpg',
          altText: 'Premium organic cotton t-shirt in crisp white with classic crew neck and reinforced shoulder seams, featuring relaxed fit and sustainable fabric texture, displayed flat with minimal wrinkles.',
          status: 'completed',
          previewUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=300&fit=crop',
          fileSize: 1670000,
          createdAt: '2024-03-02T11:30:00Z',
          tags: ['clothing', 'tshirt', 'white', 'organic']
        },
        {
          id: '15',
          originalName: 'speaker_bluetooth.jpg',
          suggestedName: 'portable-bluetooth-speaker-waterproof-outdoor.jpg',
          altText: 'Compact portable Bluetooth speaker in vibrant orange with rubberized exterior and fabric mesh front, featuring control buttons on top and carrying strap, designed for outdoor use with waterproof rating visible.',
          status: 'completed',
          previewUrl: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400&h=300&fit=crop',
          fileSize: 2340000,
          createdAt: '2024-03-01T10:00:00Z',
          tags: ['electronics', 'audio', 'orange', 'portable']
        }
      ])
    }
    setLoading(false)
  }, [])

  // Persist to localStorage
  useEffect(() => {
    if (!loading) {
      localStorage.setItem('altTextImages', JSON.stringify(items))
    }
  }, [items, loading])

  // Filter and sort
  const filteredItems = items
    .filter(item => 
      item.originalName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.altText.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
    )
    .sort((a, b) => {
      if (sortBy === 'date') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      if (sortBy === 'name') return a.originalName.localeCompare(b.originalName)
      if (sortBy === 'size') return b.fileSize - a.fileSize
      return 0
    })

  const handleDelete = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id))
    setToast({ message: 'Image removed from batch', type: 'success' })
    setTimeout(() => setToast(null), 3000)
  }

  const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.readAsDataURL(file)
      reader.onload = () => resolve(reader.result as string)
      reader.onerror = error => reject(error)
    })
  }

  const handleProcess = async (files: File[]) => {
    setLoading(true)
    for (const file of files) {
      if (file.size > 10 * 1024 * 1024) {
        setToast({ message: `${file.name} is too large (max 10MB)`, type: 'error' })
        continue
      }
      
      const id = Math.random().toString(36).substr(2, 9)
      const previewUrl = URL.createObjectURL(file)
      
      setItems(prev => [...prev, {
        id,
        originalName: file.name,
        suggestedName: '',
        altText: '',
        status: 'processing',
        previewUrl,
        fileSize: file.size,
        createdAt: new Date().toISOString(),
        tags: []
      }])

      try {
        const base64 = await fileToBase64(file)
        const systemPrompt = "You are an expert e-commerce photographer and SEO specialist. Analyze the image and provide: 1) A descriptive alt-text (under 125 characters) mentioning colors, objects, and context for accessibility. 2) An SEO-optimized filename (kebab-case, descriptive, no stop words). 3) Relevant tags. Respond in JSON format: { altText: string, suggestedName: string, tags: string[] }"
        
        const result = await askAI(`Analyze this image data: ${base64.substring(0, 1000)}...`, systemPrompt)
        
        let parsed = { altText: '', suggestedName: '', tags: [] as string[] }
        try {
          const jsonMatch = result.match(/\{[\s\S]*\}/)
          if (jsonMatch) {
            parsed = JSON.parse(jsonMatch[0])
          } else {
            throw new Error('No JSON found')
          }
        } catch {
          const cleanName = file.name.replace(/\.[^/.]+$/, '').toLowerCase().replace(/\s+/g, '-')
          parsed = {
            altText: `Product image showing ${cleanName.replace(/-/g, ' ')}`,
            suggestedName: `${cleanName}-product-image.jpg`,
            tags: ['product']
          }
        }

        setItems(prev => prev.map(item => 
          item.id === id ? {
            ...item,
            altText: parsed.altText,
            suggestedName: parsed.suggestedName,
            tags: parsed.tags,
            status: 'completed'
          } : item
        ))
      } catch (error) {
        setItems(prev => prev.map(item => 
          item.id === id ? { ...item, status: 'error' } : item
        ))
        setToast({ message: `Failed to process ${file.name}`, type: 'error' })
      }
    }
    setLoading(false)
    setToast({ message: `Processed ${files.length} images`, type: 'success' })
    setTimeout(() => setToast(null), 3000)
  }

  const exportCSV = () => {
    const completed = items.filter(i => i.status === 'completed')
    const csv = [
      'Original Filename,Suggested Filename,Alt Text,File Size (KB),Date Generated',
      ...completed.map(item => 
        `"${item.originalName}","${item.suggestedName}","${item.altText}",${Math.round(item.fileSize/1024)},"${new Date(item.createdAt).toLocaleDateString()}"`
      )
    ].join('\n')
    
    navigator.clipboard.writeText(csv)
    setToast({ message: 'CSV copied to clipboard', type: 'success' })
    setTimeout(() => setToast(null), 3000)
  }

  const exportJSON = () => {
    navigator.clipboard.writeText(JSON.stringify(items, null, 2))
    setToast({ message: 'JSON data copied to clipboard', type: 'success' })
    setTimeout(() => setToast(null), 3000)
  }

  const handleSettingsSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (userName.trim().length < 2) {
      setFormError('Name must be at least 2 characters')
      return
    }
    setFormError('')
    setToast({ message: 'Settings saved successfully', type: 'success' })
    setTimeout(() => setToast(null), 3000)
  }

  const stats = {
    total: items.length,
    completed: items.filter(i => i.status === 'completed').length,
    processing: items.filter(i => i.status === 'processing').length,
    error: items.filter(i => i.status === 'error').length,
    successRate: items.length > 0 ? Math.round((items.filter(i => i.status === 'completed').length / items.length) * 100) : 0
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-cyan-950 to-blue-950 flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className={`min-h-screen bg-gradient-to-br from-emerald-950 via-cyan-950 to-blue-950 ${darkMode ? 'dark' : ''}`}>
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="aurora-bg absolute inset-0" />
      </div>

      <nav className="sticky top-0 z-50 bg-black/20 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-400 flex items-center justify-center">
              <svg className="w-5 h-5 text-black" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-semibold text-white text-lg tracking-tight">AltText Pro</span>
          </div>
          
          <div className="flex items-center gap-1">
            {['home', 'dashboard', 'settings'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab 
                    ? 'bg-emerald-400/10 text-emerald-400' 
                    : 'text-white/60 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>
      </nav>

      <main className="relative z-10 max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">
            {activeTab === 'home' && 'Batch Alt-Text Generator'}
            {activeTab === 'dashboard' && 'Analytics Dashboard'}
            {activeTab === 'settings' && 'Settings'}
          </h1>
          <p className="text-white/60">
            {activeTab === 'home' && 'Upload images to generate SEO-optimized alt-text automatically'}
            {activeTab === 'dashboard' && 'Track your accessibility compliance progress'}
            {activeTab === 'settings' && 'Manage your preferences and data'}
          </p>
        </div>

        {activeTab === 'home' && (
          <div className="space-y-6">
            <ImageUploader onUpload={handleProcess} isLoading={loading} />
            
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div className="relative w-full sm:w-96">
                <input
                  type="text"
                  placeholder="Search by filename or alt text..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-9 px-3 bg-white/5 border border-emerald-500/20 rounded-md text-sm text-white placeholder:text-white/40 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20"
                />
              </div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="h-9 px-3 bg-white/5 border border-emerald-500/20 rounded-md text-sm text-white focus:border-emerald-400 focus:outline-none"
              >
                <option value="date">Sort by Date</option>
                <option value="name">Sort by Name</option>
                <option value="size">Sort by Size</option>
              </select>
            </div>

            {filteredItems.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <div className="w-16 h-16 mb-4 rounded-full bg-emerald-500/10 flex items-center justify-center">
                  <svg className="w-8 h-8 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-white mb-2">No images found</h3>
                <p className="text-sm text-white/60 mb-4">
                  {items.length === 0 ? 'Upload your first batch to generate alt-text' : 'Try adjusting your search query'}
                </p>
                {items.length === 0 && (
                  <button 
                    onClick={() => document.getElementById('file-input')?.click()}
                    className="px-4 py-2 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-500 hover:to-cyan-500 text-black font-medium rounded-lg text-sm transition-all"
                  >
                    Upload Images
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredItems.map((item, index) => (
                  <ImageCard 
                    key={item.id} 
                    item={item} 
                    onDelete={() => handleDelete(item.id)}
                    index={index}
                  />
                ))}
              </div>
            )}

            {items.some(i => i.status === 'completed') && (
              <div className="fixed bottom-6 right-6">
                <button
                  onClick={exportCSV}
                  className="px-6 py-3 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-500 hover:to-cyan-500 text-black font-semibold rounded-xl shadow-lg shadow-emerald-500/25 transition-all flex items-center gap-2"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                  </svg>
                  Export CSV
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatsCard label="Total Images" value={stats.total} icon="image" />
              <StatsCard label="Processed" value={stats.completed} icon="check" />
              <StatsCard label="Success Rate" value={`${stats.successRate}%`} icon="chart" />
              <StatsCard label="Pending" value={stats.processing} icon="clock" />
            </div>
            
            <div className="bg-white/5 backdrop-blur-lg border border-emerald-500/20 rounded-2xl p-6">
              <h3 className="text-lg font-medium text-white mb-4">Recent Activity</h3>
              {items.length === 0 ? (
                <p className="text-white/60 text-sm">No activity recorded yet</p>
              ) : (
                <div className="space-y-3">
                  {items.slice(0, 5).map(item => (
                    <div key={item.id} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full ${item.status === 'completed' ? 'bg-emerald-400' : item.status === 'error' ? 'bg-red-400' : 'bg-amber-400'}`} />
                        <span className="text-sm text-white/80 truncate max-w-[200px]">{item.originalName}</span>
                      </div>
                      <span className="text-xs text-white/40">{new Date(item.createdAt).toLocaleDateString()}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'settings' && (
          <div className="max-w-2xl space-y-6">
            <form onSubmit={handleSettingsSubmit} className="bg-white/5 backdrop-blur-lg border border-emerald-500/20 rounded-2xl p-6">
              <h3 className="text-lg font-medium text-white mb-4">Profile Settings</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-white/80 mb-1">Display Name</label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="e.g. Sarah Chen"
                    className="w-full h-9 px-3 bg-white/5 border border-emerald-500/20 rounded-md text-sm text-white placeholder:text-white/30 focus:border-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/20"
                  />
                  {formError && <p className="mt-1 text-xs text-red-400">{formError}</p>}
                </div>
                <div className="flex items-center justify-between py-2">
                  <span className="text-sm text-white/80">Dark Mode</span>
                  <button
                    type="button"
                    onClick={() => setDarkMode(!darkMode)}
                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${darkMode ? 'bg-emerald-400' : 'bg-white/20'}`}
                  >
                    <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${darkMode ? 'translate-x-6' : 'translate-x-1'}`} />
                  </button>
                </div>
                <button
                  type="submit"
                  className="w-full px-4 py-2 bg-gradient-to-r from-emerald-400 to-cyan-400 hover:from-emerald-500 hover:to-cyan-500 text-black font-semibold rounded-lg text-sm transition-all"
                >
                  Save Changes
                </button>
              </div>
            </form>

            <div className="bg-white/5 backdrop-blur-lg border border-emerald-500/20 rounded-2xl p-6">
              <h3 className="text-lg font-medium text-white mb-4">Data Management</h3>
              <div className="space-y-3">
                <button
                  onClick={exportJSON}
                  className="w-full px-4 py-2 bg-white/5 hover:bg-white/10 border border-emerald-500/20 rounded-lg text-sm text-white transition-colors text-left flex items-center justify-between"
                >
                  <span>Export All Data (JSON)</span>
                  <svg className="w-4 h-4 text-white/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </button>
                <button
                  onClick={() => {
                    setItems([])
                    setToast({ message: 'All data cleared', type: 'success' })
                    setTimeout(() => setToast(null), 3000)
                  }}
                  className="w-full px-4 py-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 rounded-lg text-sm text-red-400 transition-colors text-left"
                >
                  Clear All Data
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {toast && <Toast message={toast.message} type={toast.type} onClose={() => setToast(null)} />}
    </div>
  )
}
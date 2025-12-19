'use client'
import { useState, useEffect } from 'react'
import { Download, Play, Sparkles, BookOpen, Users, Target, Zap, Award } from 'lucide-react'
import { motion } from 'framer-motion'
import Button from '@/components/ui/button'
import { DemoVideo } from '@/components/DemoVideo'
import { contentData } from '@/lib/contentData'
import { SparklesText } from '@/components/ui/sparkles-text'

const HeroSection = () => {
    const iconMap = {
        'Target': Target,
        'Users': Users,
        'Zap': Zap,
        'Award': Award
    };
    const [scrollY, setScrollY] = useState(0);
    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);
    return (
        <section id="home" className="relative w-full bg-[#050505] overflow-hidden">
            {/* Part 1: Hero Top (Extended Height) */}
            <div className="relative min-h-[100vh] flex flex-col items-center pt-48 pb-20">
                {/* Background Gradients */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-500/10 rounded-full blur-[120px] animate-pulse"></div>
                </div>
                <div className="w-full max-w-[1600px] mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
                    <div className="flex flex-col items-center justify-center text-center relative">
                        {/* Main Content - Compact */}
                        <div className="space-y-4 max-w-2xl mx-auto relative z-30">
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#1DB954]/10 border border-[#1DB954]/20 rounded-full backdrop-blur-sm mx-auto">
                                <Sparkles className="w-4 h-4 text-[#1DB954]" />
                                <span className="text-xs text-[#1DB954] font-medium">AI-Powered Reading App</span>
                            </div>
                            <h1 className="font-display text-7xl sm:text-7xl md:text-7xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                                <span className="block text-white">Reading,</span>
                                <SparklesText
                                    text="Visualize"
                                    className="block mt-2 bg-gradient-to-r from-green-300 via-[#19cb57] to-green-200 bg-clip-text text-transparent animate-gradient bg-[length:200%_auto] text-7xl sm:text-7xl md:text-7xl lg:text-7xl font-bold leading-[1.1] tracking-tight"
                                    colors={{ first: '#1DB954', second: '#4ade80' }}
                                />
                            </h1>
                            <p className="text-2xl sm:text-3xl text-white font-semibold mt-6 mb-2">
                                Turn every book into an experience.
                            </p>
                            <p className="text-base sm:text-lg md:text-xl text-gray-300 leading-relaxed max-w-3xl mx-auto font-light">
                                VisualIt transforms ordinary text into vivid visuals, dynamic audio, and multi-sensory storytelling — powered by AI that understands your book as deeply as you do.
                            </p>
                            <p className="text-lg sm:text-xl text-[#1DB954] font-medium mt-4 mb-6">
                                Stop imagining. Start experiencing.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
                                <a
                                    href="https://play.google.com/store/apps/details?id=com.visualit.app.visualit&hl=en"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <Button className="group text-base sm:text-lg px-8 py-6 shadow-2xl shadow-[#1DB954]/30 hover:shadow-[#1DB954]/50 transition-all hover:scale-105 bg-gradient-to-r from-[#1DB954] to-green-600 hover:from-[#1DB954]/90 hover:to-green-600/90 font-semibold">
                                        <Download className="mr-2 h-5 w-5 group-hover:animate-bounce" />
                                        Get Started Free
                                    </Button>
                                </a>
                                <div className="w-full sm:w-auto">
                                    <DemoVideo
                                        trigger={
                                            <Button
                                                variant="outline"
                                                className="text-base sm:text-lg px-8 py-6 shadow-lg hover:shadow-xl transition-all hover:scale-105 border-2 border-white/20 hover:bg-white/10 hover:border-[#1DB954]/50 backdrop-blur-sm font-semibold"
                                            >
                                                <Play className="mr-2 h-5 w-5" />
                                                Watch How It Works
                                            </Button>
                                        }
                                    />
                                </div>
                            </div>

                        </div>
                        {/* Side Visualizations (Floating Elements) */}
                        <div className="absolute top-1/2 -translate-y-1/2 left-0 hidden xl:block opacity-60 pointer-events-none">
                            <div className="relative w-64 h-64 animate-float-slow">
                                <div className="absolute inset-0 border-2 border-[#1DB954]/20 rounded-full border-dashed animate-spin-slow"></div>
                                <BookOpen className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 text-[#1DB954]/40" />
                                <div className="absolute top-0 right-0 w-3 h-3 bg-[#1DB954] rounded-full shadow-[0_0_15px_#1DB954]"></div>
                            </div>
                        </div>
                        <div className="absolute top-1/2 -translate-y-1/2 right-0 hidden xl:block opacity-60 pointer-events-none">
                            <div className="relative w-48 h-48 animate-float-reverse">
                                <div className="absolute inset-0 border border-white/10 rounded-3xl rotate-12"></div>
                                <div className="absolute -inset-4 border border-white/5 rounded-3xl -rotate-6"></div>
                                <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 text-purple-500/40" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Part 2: About Content (Reading Reimagined) - Integrated */}
            <div className="relative z-50 w-full py-20 px-6">
                <div className="max-w-7xl mx-auto relative z-50 w-full">
                    {/* Title */}
                    <div className="text-center mb-24">
                        <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full backdrop-blur-sm mb-6">
                            <Sparkles className="w-4 h-4 text-[#1DB954]" />
                            <span className="text-xs text-white/80 font-medium">Our Values</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                            Reading <span className="bg-gradient-to-r from-green-500 via-green-600 to-green-800 bg-clip-text text-transparent">Reimagined</span>
                        </h2>
                        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                            {contentData.about.subtitle}
                        </p>
                    </div>

                    {/* 3-Column Layout */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
                        {/* Left Column */}
                        <div className="space-y-8">
                            {contentData.about.values.slice(0, 2).map((value, index) => {
                                const IconComponent = iconMap[value.icon];
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: -50 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        className="bg-[#0f0f0f] border border-white/5 rounded-3xl p-8 hover:border-[#1DB954]/30 transition-all duration-300 group"
                                    >
                                        <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#1DB954]/10 transition-colors">
                                            <IconComponent className="w-6 h-6 text-white group-hover:text-[#1DB954] transition-colors" />
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                                        <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
                                    </motion.div>
                                )
                            })}
                        </div>

                        {/* Center Column - Phone */}
                        <div className="relative flex justify-center py-12 lg:py-0">
                            <div className="relative w-full max-w-[320px] bg-[#0a0a0a] border-[8px] border-[#1a1a1a] rounded-[3rem] shadow-2xl overflow-hidden aspect-[9/19]">
                                {/* Screen Content */}
                                <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black">
                                    {/* Mock Header */}
                                    <div className="h-16 bg-black/50 backdrop-blur-md flex items-center justify-between px-6 border-b border-white/5">
                                        <div className="w-8 h-8 rounded-full bg-white/10" />
                                        <div className="w-20 h-4 rounded-full bg-white/10" />
                                    </div>

                                    {/* Mock Body */}
                                    <div className="p-6 space-y-6">
                                        <div className="space-y-3">
                                            <div className="w-16 h-16 rounded-2xl bg-[#1DB954]/20 flex items-center justify-center">
                                                <Sparkles className="w-8 h-8 text-[#1DB954]" />
                                            </div>
                                            <div className="h-6 w-3/4 bg-white/10 rounded-full" />
                                            <div className="h-4 w-full bg-white/5 rounded-full" />
                                            <div className="h-4 w-2/3 bg-white/5 rounded-full" />
                                        </div>

                                        <div className="p-4 rounded-2xl bg-white/5 border border-white/5 space-y-3">
                                            <div className="flex items-center gap-3">
                                                <div className="w-8 h-8 rounded-full bg-white/10" />
                                                <div className="h-4 w-24 bg-white/10 rounded-full" />
                                            </div>
                                            <div className="h-20 w-full bg-white/5 rounded-xl" />
                                        </div>
                                    </div>

                                    {/* Mock Tab Bar */}
                                    <div className="absolute bottom-0 left-0 right-0 h-20 bg-black/80 backdrop-blur-md border-t border-white/5 flex items-center justify-around px-6">
                                        <div className="w-6 h-6 rounded-full bg-[#1DB954]" />
                                        <div className="w-6 h-6 rounded-full bg-white/20" />
                                        <div className="w-6 h-6 rounded-full bg-white/20" />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Right Column */}
                        <div className="space-y-8">
                            {contentData.about.values.slice(2, 4).map((value, index) => {
                                const IconComponent = iconMap[value.icon];
                                return (
                                    <motion.div
                                        key={index}
                                        initial={{ opacity: 0, x: 50 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ duration: 0.5, delay: index * 0.1 }}
                                        className="bg-[#0f0f0f] border border-white/5 rounded-3xl p-8 hover:border-[#1DB954]/30 transition-all duration-300 group"
                                    >
                                        <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#1DB954]/10 transition-colors">
                                            <IconComponent className="w-6 h-6 text-white group-hover:text-[#1DB954] transition-colors" />
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-3">{value.title}</h3>
                                        <p className="text-gray-400 text-sm leading-relaxed">{value.description}</p>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
export default HeroSection
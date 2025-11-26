'use client'

import { motion, useScroll, useTransform, useMotionValue, MotionValue } from 'framer-motion'
import { ArrowRight, BookOpen, Sparkles, Play } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { SparklesText } from "@/components/ui/sparkles-text"
import { useRef, useEffect, useState } from 'react'
import { DemoVideo } from '@/components/DemoVideo'

interface MouseMoveEvent {
    currentTarget: HTMLElement;
    clientX: number;
    clientY: number;
}

const HeroSection = () => {
    const containerRef = useRef<HTMLDivElement>(null)
    const { scrollY: scrollYMotion } = useScroll()
    const [scrollY, setScrollY] = useState(0);

    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Parallax effects
    const y1 = useTransform(scrollYMotion, [0, 1000], [0, 400])
    const y2 = useTransform(scrollYMotion, [0, 1000], [0, -200])

    // Mouse follow effect for spotlight
    const mouseX = useMotionValue(0)
    const mouseY = useMotionValue(0)

    function handleMouseMove({ currentTarget, clientX, clientY }: MouseMoveEvent) {
        const { left, top } = currentTarget.getBoundingClientRect()
        mouseX.set(clientX - left)
        mouseY.set(clientY - top)
    }

    return (
        <section
            ref={containerRef}
            className="relative w-full overflow-hidden z-0"
            onMouseMove={handleMouseMove}
        >
            {/* Hero Container */}
            <div className="relative min-h-[100vh] flex flex-col items-center pt-48 pb-80">
                {/* Spotlight Effect - Using brand-primary token */}
                <div className="absolute inset-0 pointer-events-none z-0">
                    <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[80%] h-[800px] bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-brand-primary/20 via-black/0 to-transparent blur-[120px]" />
                </div>

                {/* Grid Background */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />

                {/* Floating Elements with z-20 for depth */}
                <motion.div style={{ y: y1, x: -100 }} className="absolute top-40 left-[10%] opacity-20 pointer-events-none hidden lg:block z-20">
                    <BookOpen className="w-24 h-24 text-white" />
                </motion.div>
                <motion.div style={{ y: y2, x: 100 }} className="absolute top-60 right-[10%] opacity-20 pointer-events-none hidden lg:block z-20">
                    <Sparkles className="w-20 h-20 text-brand-primary" />
                </motion.div>

                {/* Main Content */}
                <div className="relative z-10 container mx-auto px-6 flex flex-col items-center text-center">

                    {/* Badge - Using brand-primary token */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, ease: "easeOut" }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-8 hover:bg-white/10 transition-colors cursor-pointer group"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-primary"></span>
                        </span>
                        <span className="text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                            v2.0 is now live
                        </span>
                        <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-white transition-colors group-hover:translate-x-0.5 duration-300" />
                    </motion.div>

                    {/* Hero Text - Using brand-primary token */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
                        className="relative mb-8"
                    >
                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter text-white mb-2">
                            Read. <br className="md:hidden" />
                            <span className="relative inline-block">
                                <span className="absolute -inset-2 bg-gradient-to-r from-brand-primary/20 to-purple-500/20 blur-2xl opacity-50"></span>
                                <SparklesText text="Visualize." className="relative z-10 text-transparent bg-clip-text bg-gradient-to-r from-brand-primary via-emerald-400 to-brand-primary animate-gradient text-10xl md:text-9xl leading-none" />
                            </span>
                            <br />
                            Understand.
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed"
                    >
                        Transform your reading experience with AI-powered visualization.
                        Turn complex text into vivid imagery instantly.
                    </motion.p>

                    {/* Buttons - Using brand-primary token */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row items-center gap-4 mb-20"
                    >
                        <Button
                            size="lg"
                            className="h-14 px-8 rounded-full bg-brand-primary hover:bg-brand-primary/90 text-black font-bold text-lg transition-all hover:scale-105 hover:shadow-[0_0_40px_-10px_rgba(29,185,84,0.5)]"
                        >
                            Get Started Free
                            <ArrowRight className="ml-2 w-5 h-5" />
                        </Button>
                        <DemoVideo
                            trigger={
                                <Button
                                    size="lg"
                                    variant="outline"
                                    className="h-14 px-8 rounded-full border-white/10 bg-white/5 hover:bg-white/10 text-white backdrop-blur-md font-medium text-lg transition-all hover:scale-105"
                                >
                                    <Play className="mr-2 w-5 h-5 fill-current" />
                                    Watch Demo
                                </Button>
                            }
                        />
                    </motion.div>
                </div>

                {/* Glow behind phone - z-30 - Using brand-primary token */}
                <div className="absolute bottom-[-480px] left-1/2 -translate-x-1/2 w-full max-w-[350px] z-30 pointer-events-none">
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[150%] h-[150%] bg-brand-primary/30 blur-[100px] rounded-full opacity-60"></div>
                </div>

                {/* Stacked phone layers for scroll animation - z-20 to z-0 */}
                {Array.from({ length: 4 }).map((_, i) => (
                    <div
                        key={i}
                        className="absolute bottom-[-480px] left-1/2 -translate-x-1/2 w-full max-w-[350px] perspective-[1000px]"
                        style={{
                            transform: `translateY(${Math.max(0, scrollY - 300 - i * 30)}px)`,
                            opacity: 0.6 - i * 0.1,
                            zIndex: 20 - i * 5,
                        }}
                    >
                        <div className="relative bg-[#0a0a0a] border-8 border-[#1a1a1a] rounded-[3rem] shadow-2xl overflow-hidden"></div>
                    </div>
                ))}

                {/* Phone Bridge - Positioned to straddle the sections - z-40 - Using brand-primary token */}
                <div className="absolute bottom-[-480px] left-1/2 -translate-x-1/2 w-full max-w-[350px] z-40 perspective-[1000px] [mask-image:linear-gradient(to_bottom,black_70%,transparent_100%)]">
                    {/* Phone Body */}
                    <div className="relative bg-[#0a0a0a] border-8 border-[#1a1a1a] rounded-[3rem] shadow-2xl overflow-hidden">
                        {/* Screen Content Placeholder */}
                        <div className="aspect-[9/19] bg-gradient-to-b from-gray-900 to-black relative overflow-hidden">
                            {/* Mock UI Elements */}
                            <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-black/80 to-transparent z-10"></div>
                            <div className="p-6 space-y-4 mt-12">
                                <div className="w-16 h-16 bg-brand-primary/20 rounded-2xl flex items-center justify-center mb-6">
                                    <Sparkles className="w-8 h-8 text-brand-primary" />
                                </div>
                                <div className="h-4 w-3/4 bg-white/10 rounded-full"></div>
                                <div className="h-4 w-1/2 bg-white/10 rounded-full"></div>
                                <div className="h-32 w-full bg-white/5 rounded-xl mt-8 border border-white/5"></div>
                                <div className="h-4 w-2/3 bg-white/10 rounded-full"></div>
                                <div className="h-4 w-1/2 bg-white/10 rounded-full"></div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Gradient Mask for seamless blending with Features section */}
                <div className="section-mask-bottom" />
            </div>
        </section>
    )
}

export default HeroSection

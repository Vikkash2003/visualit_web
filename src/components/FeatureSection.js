'use client'
import { contentData } from '@/lib/contentData'
import { Image, Speaker, BookOpen, Smartphone, Heart, Flame, Brain, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

const FeatureSection = () => {
    const iconMap = {
        'Image': Image,
        'SpeakerWave': Speaker, // Mapped SpeakerWave to Speaker
        'BookOpen': BookOpen,
        'DevicePhoneMobile': Smartphone, // Mapped DevicePhoneMobile to Smartphone
        'Heart': Heart,
        'Fire': Flame, // Mapped Fire to Flame
        'Brain': Brain,
        'Sparkles': Sparkles
    }

    return (
        <section id="feature" className="py-20 bg-black relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[20%] right-[-10%] w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-green-500/10 rounded-full blur-[120px]"></div>
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/5 border border-white/10 rounded-full backdrop-blur-sm mb-6">
                        <Sparkles className="w-4 h-4 text-[#1DB954]" />
                        <span className="text-xs text-white/80 font-medium">{contentData.features.badge.text}</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">{contentData.features.title}</h2>
                    <p className="text-gray-400 max-w-2xl mx-auto text-lg">{contentData.features.subtitle}</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {contentData.features.items.map((item, index) => {
                        const Icon = iconMap[item.icon] || Sparkles
                        return (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-[#1DB954]/30 transition-all duration-300 hover:-translate-y-1"
                            >
                                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                                    <Icon className="w-6 h-6 text-white" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                <p className="text-gray-400 text-sm leading-relaxed">{item.description}</p>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
export default FeatureSection
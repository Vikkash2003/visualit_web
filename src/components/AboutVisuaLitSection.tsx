'use client'

import { useState, useEffect } from 'react';
import { Users, Target, Zap, Award, LucideIcon } from 'lucide-react';
import { contentData } from '@/lib/contentData';
import { cn } from '@/lib/utils';

// Type definitions
interface ValueItem {
    icon: string;
    title: string;
    description: string;
}

interface SectionHeaderProps {
    isVisible: boolean;
    subtitle: string;
}

interface ValueCardProps {
    value: ValueItem;
    index: number;
    isVisible: boolean;
}

// Icon mapping
const iconMap: Record<string, LucideIcon> = {
    'Target': Target,
    'Users': Users,
    'Zap': Zap,
    'Award': Award
};

// Atomic Components
const SectionHeader = ({ isVisible, subtitle }: SectionHeaderProps) => (
    <div
        className={cn(
            'text-center mb-16 transition-all duration-1000',
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
        )}
    >
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            Reading <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Reimagined</span>
        </h2>
        <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            {subtitle}
        </p>
    </div>
);

const ValueCard = ({ value, index, isVisible }: ValueCardProps) => {
    const IconComponent = iconMap[value.icon];

    return (
        <article
            className={cn(
                'group glass-panel rounded-2xl p-6',
                'hover:border-brand-primary hover:shadow-lg hover:shadow-brand-primary/20',
                'transition-all duration-300 hover:-translate-y-2',
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
            )}
            style={{
                transitionDelay: isVisible ? `${index * 100}ms` : '0ms'
            }}
        >
            <div className="text-brand-primary mb-4 group-hover:scale-110 transition-transform duration-300">
                {IconComponent && <IconComponent className="w-8 h-8" />}
            </div>
            <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand-primary transition-colors">
                {value.title}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
                {value.description}
            </p>
        </article>
    );
};

// Main Component
const AboutVisuaLitSection = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        setIsVisible(true);
    }, []);

    return (
        <section
            id="about"
            className="min-h-screen py-20 px-6 w-full relative overflow-hidden snap-start scroll-mt-24 flex items-center z-0 -mt-96"
        >
            {/* Gradient Mask for Visual Continuity - Top */}
            <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black via-black/50 to-transparent pointer-events-none z-10" />

            {/* Gradient Mask for Visual Continuity - Bottom */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black via-black/50 to-transparent pointer-events-none z-10" />

            <div className="max-w-7xl mx-auto relative z-50 w-full">
                <SectionHeader
                    isVisible={isVisible}
                    subtitle={contentData.about.subtitle}
                />

                {/* Values Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {contentData.about.values.map((value: ValueItem, index: number) => (
                        <ValueCard
                            key={index}
                            value={value}
                            index={index}
                            isVisible={isVisible}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default AboutVisuaLitSection;

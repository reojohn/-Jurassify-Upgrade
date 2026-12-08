

const ReactIcon = '/resources-icons/react.png';
const PHPIcon = '/resources-icons/phplogo.png';
const LaravelIcon = '/favicon.svg';
const TailwindIcon = '/resources-icons/tailwind.png';
const InertiaIcon = '/resources-icons/inertia.png';
const FramerMotionIcon = '/resources-icons/framer-motion.svg';

export type Tool = {
    name: string;
    iconSrc: string;
    color: string;
};

const tools: Tool[] = [
    { name: 'React', iconSrc: ReactIcon, color: 'text-blue-400' },
    
    { name: 'PHP', iconSrc: PHPIcon, color: 'text-purple-500' },
    { name: 'Laravel', iconSrc: LaravelIcon, color: 'text-red-500' },
    { name: 'Tailwind CSS', iconSrc: TailwindIcon, color: 'text-cyan-400' },
    { name: 'Inertia.js', iconSrc: InertiaIcon, color: 'text-indigo-600' },
    { name: 'Framer Motion', iconSrc: FramerMotionIcon, color: 'text-pink-500' },
];

export default function ResourcesSection() {
    return (
        <section className="bg-[var(--j-surface)] j-muted py-16 px-6 border-t border-[var(--j-border)] ">
            <div className="mx-auto max-w-7xl">
                <div className="text-center mb-12">
                    <h2 className="j-section-title">
                        Core Technologies & Resources
                    </h2>
                    <p className="mt-3 text-lg j-muted max-w-3xl mx-auto">
                        Built with Laravel, React, Inertia and Tailwind CSS, with mapping and visualization tools.
                    </p>
                </div>

                {/* Grid Container for Tools */}
                <div
                    className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 justify-items-center"
                >
                    {tools.map((tool) => (
                        <div
                            key={tool.name}
                            className="flex flex-col items-center p-4 bg-[var(--j-surface)] rounded-xl shadow-lg border border-[var(--j-border)] w-full 
                                       "
                        >
                            <div className="mb-2">
                                <img loading="lazy" decoding="async" src={tool.iconSrc} alt={`${tool.name} icon`} className="w-12 h-12 object-contain mx-auto" />
                            </div>
                            <h3 className="text-md font-semibold j-muted text-center">{tool.name}</h3>
                        </div>
                    ))}
                </div>

                <div className="mt-10 text-center text-sm j-muted ">
                    <p>
                        Map data provided by Leaflet and OpenStreetMap.
                    </p>
                </div>
            </div>
        </section>
    );
}

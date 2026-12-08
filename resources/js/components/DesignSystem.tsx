import type { ButtonHTMLAttributes, ReactNode } from 'react';

export function SectionHeading({ eyebrow, title, children, page = false }: { eyebrow: string; title: string; children?: ReactNode; page?: boolean }) {
    return <div className="j-heading"><p className="j-kicker">{eyebrow}</p>{page ? <h1 className="j-title">{title}</h1> : <h2 className="j-section-title">{title}</h2>}{children && <p className="j-muted">{children}</p>}</div>;
}
export function MuseumButton({ variant = 'secondary', className = '', type = 'button', ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' }) {
    return <button {...props} type={type} className={`j-btn ${variant === 'primary' ? 'j-btn-primary' : ''} ${className}`} />;
}

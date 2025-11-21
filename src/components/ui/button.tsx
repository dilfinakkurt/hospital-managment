import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// Since I didn't install cva or radix-slot, I will implement a simpler version or I should install them.
// Actually, for a "beautiful" app, I should probably install `class-variance-authority` and `clsx` and `tailwind-merge` properly.
// I already installed clsx and tailwind-merge. I'll install cva and radix-slot now to make it proper.
// Wait, I can just write standard React components with tailwind classes for now to avoid more installs if I want to be fast, 
// but cva is really nice.
// Let's stick to simple props for now to avoid dependency hell if I can't run commands easily.
// But I can run commands.
// Let's just use simple Tailwind for now.

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'default' | 'outline' | 'ghost' | 'danger';
    size?: 'sm' | 'md' | 'lg';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'default', size = 'md', ...props }, ref) => {
        const variants = {
            default: "bg-blue-600 text-white hover:bg-blue-700 shadow-sm",
            outline: "border border-slate-200 bg-transparent hover:bg-slate-100 text-slate-900",
            ghost: "hover:bg-slate-100 text-slate-700",
            danger: "bg-red-500 text-white hover:bg-red-600",
        }

        const sizes = {
            sm: "h-8 px-3 text-xs",
            md: "h-10 px-4 py-2",
            lg: "h-12 px-8 text-lg",
        }

        return (
            <button
                className={cn(
                    "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 disabled:opacity-50 disabled:pointer-events-none ring-offset-white",
                    variants[variant],
                    sizes[size],
                    className
                )}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button }

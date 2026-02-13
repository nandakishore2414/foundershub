import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, PlusSquare, User } from 'lucide-react';

export default function BottomNav() {
    const navItems = [
        { icon: Home, label: 'Home', path: '/feed' },
        { icon: PlusSquare, label: 'Upload', path: '/upload' },
        { icon: User, label: 'Profile', path: '/profile' },
    ];

    return (
        <nav className="absolute bottom-0 left-0 right-0 bg-white border-t border-border px-6 py-3 flex justify-between items-center z-50">
            {navItems.map((item) => (
                <NavLink
                    key={item.label}
                    to={item.path}
                    className={({ isActive }) =>
                        `flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'
                        }`
                    }
                >
                    {({ isActive }) => (
                        <>
                            <item.icon
                                size={24}
                                strokeWidth={isActive ? 2.5 : 2}
                                fill={isActive ? 'currentColor' : 'none'}
                                className={isActive ? 'scale-110 transition-transform' : ''}
                            />
                            <span className="text-[10px] font-medium">{item.label}</span>
                        </>
                    )}
                </NavLink>
            ))}
        </nav>
    );
}

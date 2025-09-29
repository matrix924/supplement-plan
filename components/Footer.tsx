import React from 'react';
import type { TranslationContent } from '../types';
import { InstagramIcon, YoutubeIcon, FacebookIcon, TiktokIcon } from './icons';

interface FooterProps {
    content: TranslationContent['footer'];
}

const Footer: React.FC<FooterProps> = ({ content }) => {
    return (
        <footer className="bg-gray-900/50 text-gray-300 py-8 mt-16">
            <div className="container mx-auto px-4">
                <div className="border-t-2 border-amber-400 mb-8"></div>
                
                <div className="flex justify-center items-center">
                    {/* Social Links */}
                    <div className="flex items-center space-x-8">
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label={content.socials.instagram} className="text-gray-400 hover:text-amber-400 transition-all duration-300 transform hover:scale-110">
                            <InstagramIcon className="w-10 h-10" />
                        </a>
                         <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" aria-label={content.socials.youtube} className="text-gray-400 hover:text-amber-400 transition-all duration-300 transform hover:scale-110">
                            <YoutubeIcon className="w-10 h-10" />
                        </a>
                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label={content.socials.facebook} className="text-gray-400 hover:text-amber-400 transition-all duration-300 transform hover:scale-110">
                            <FacebookIcon className="w-10 h-10" />
                        </a>
                        <a href="https://tiktok.com" target="_blank" rel="noopener noreferrer" aria-label={content.socials.tiktok} className="text-gray-400 hover:text-amber-400 transition-all duration-300 transform hover:scale-110">
                            <TiktokIcon className="w-10 h-10" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
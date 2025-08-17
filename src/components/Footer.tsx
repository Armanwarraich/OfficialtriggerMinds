import React from 'react';
import { Instagram, Linkedin, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border mt-20">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
              <span className="text-white font-bold text-sm">TM</span>
            </div>
            <div>
              <h3 className="font-bold gradient-text">Trigger Mind Club ASET</h3>
              <p className="text-sm text-muted-foreground">Where Logic and Chaos Meet</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <a
              href="https://instagram.com/triggermind_aset"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors hover-scale"
            >
              <Instagram className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com/company/triggermind-aset"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors hover-scale"
            >
              <Linkedin className="h-5 w-5" />
            </a>
            <a
              href="mailto:triggermind@aset.edu.in"
              className="text-muted-foreground hover:text-accent transition-colors hover-scale"
            >
              <Mail className="h-5 w-5" />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-4 border-t border-border text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Trigger Mind Club ASET. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
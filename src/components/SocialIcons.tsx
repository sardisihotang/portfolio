import { Github, Linkedin, Mail, MapPin } from 'lucide-react';
import type { SocialItem } from '../data/types';

export function SocialIcon({ id, className = 'w-4 h-4' }: { id: SocialItem['id']; className?: string }) {
  switch (id) {
    case 'github':
      return <Github className={className} aria-hidden="true" />;
    case 'linkedin':
      return <Linkedin className={className} aria-hidden="true" />;
    case 'email':
      return <Mail className={className} aria-hidden="true" />;
    case 'location':
      return <MapPin className={className} aria-hidden="true" />;
  }
}

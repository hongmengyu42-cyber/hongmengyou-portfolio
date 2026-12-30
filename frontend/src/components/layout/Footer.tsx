import { useContent } from '../../content/ContentProvider';
import { SocialLinks } from './SocialLinks';

export function Footer() {
  const { profile } = useContent();
  const owner = profile.data?.fullName?.trim();
  return (
    <footer className="border-t border-line bg-surface-2">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()}
          {owner ? ` ${owner}` : ''}. All rights reserved.
        </p>
        {profile.data ? <SocialLinks profile={profile.data} variant="inline" /> : null}
        <a href="#main" className="inline-flex min-h-11 items-center text-sm font-medium text-accent-text underline-offset-4 hover:underline">
          Back to top
        </a>
      </div>
    </footer>
  );
}

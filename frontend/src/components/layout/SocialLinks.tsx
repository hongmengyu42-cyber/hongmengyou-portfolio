import type { Profile } from '../../api/types';
import { externalLinkProps, safeExternalUrl } from '../../lib/safeUrl';
import { DevPlaceholder } from '../ui/DevPlaceholder';
import { Icon } from '../ui/Icon';

const buttonItemClass =
  'inline-flex min-h-11 items-center gap-2 rounded-control border border-field/75 bg-surface/70 px-4 text-[0.9375rem] font-medium text-ink transition-colors hover:border-field hover:bg-surface-2 dark:border-line dark:bg-surface dark:hover:border-field/70 dark:hover:bg-canvas/70';

const inlineItemClass =
  'inline-flex min-h-11 items-center gap-1.5 rounded-control px-2 text-sm font-medium text-muted transition-colors hover:text-ink';

/** GitHub, LinkedIn and email, each shown only when the profile has a valid value for it. */
export function SocialLinks({ profile, variant = 'buttons' }: { profile: Profile; variant?: 'buttons' | 'inline' }) {
  const github = safeExternalUrl(profile.githubUrl);
  const linkedin = safeExternalUrl(profile.linkedinUrl);
  const email = profile.publicEmail?.trim() || null;
  const itemClass = variant === 'inline' ? inlineItemClass : buttonItemClass;
  return (
    <ul className={`flex flex-wrap ${variant === 'inline' ? 'gap-x-3 gap-y-1' : 'gap-3'}`}>
      {github ? (
        <li>
          <a href={github} className={itemClass} {...externalLinkProps}>
            <Icon name="github" /> GitHub{' '}<span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ) : null}
      {linkedin ? (
        <li>
          <a href={linkedin} className={itemClass} {...externalLinkProps}>
            <Icon name="linkedin" /> LinkedIn{' '}<span className="sr-only">(opens in a new tab)</span>
          </a>
        </li>
      ) : null}
      {email ? (
        <li>
          <a href={`mailto:${email}`} className={itemClass}>
            <Icon name="mail" /> {email}
          </a>
        </li>
      ) : null}
      {!github && !linkedin && !email ? (
        <li>
          <DevPlaceholder>add GitHub, LinkedIn and email in Admin → Profile</DevPlaceholder>
        </li>
      ) : null}
    </ul>
  );
}

import type { SkillCategory } from '../../api/types';
import { useContent } from '../../content/ContentProvider';
import { groupSkills } from '../../lib/skillGroups';
import { AsyncState } from '../ui/AsyncState';
import { DevPlaceholder } from '../ui/DevPlaceholder';
import { Icon, type IconName } from '../ui/Icon';
import { Reveal } from '../ui/Reveal';
import { Section } from '../ui/Section';
import { Skeleton } from '../ui/Skeleton';

const ICONS: Record<SkillCategory, IconName> = {
  LANGUAGES: 'code',
  BACKEND: 'server',
  FRONTEND: 'layout',
  DATABASES: 'database',
  DEVOPS: 'terminal',
};

export function Skills() {
  const { skills } = useContent();
  const groups = groupSkills(skills.data ?? []);
  return (
    <Section id="skills" eyebrow="02 / Skills" title="Tools I work with" description="Grouped by where they sit in the stack." tinted>
      <AsyncState
        loading={skills.loading}
        error={skills.error}
        onRetry={skills.reload}
        label="skills"
        skeleton={
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <Skeleton className="h-36" />
            <Skeleton className="h-36" />
            <Skeleton className="h-36" />
          </div>
        }
        isEmpty={groups.length === 0}
        empty={<DevPlaceholder>add skills in Admin → Skills</DevPlaceholder>}
      >
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group, index) => (
            <li key={group.id} className={group.skills.length >= 6 ? 'sm:col-span-2' : ''}>
              <Reveal delay={index * 0.05} className="h-full">
                <article className="card card-hover h-full p-5" aria-labelledby={`skills-${group.id}`}>
                  <div className="mb-4 flex items-center gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-control bg-surface-2 text-accent-text">
                      <Icon name={ICONS[group.id]} size={18} />
                    </span>
                    <h3 id={`skills-${group.id}`} className="text-base font-semibold sm:text-lg">
                      {group.label}
                    </h3>
                  </div>
                  <ul className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li key={skill.id} className="rounded-control border border-line bg-surface-2 px-3 py-1 font-mono text-sm">
                        {skill.name}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </AsyncState>
    </Section>
  );
}

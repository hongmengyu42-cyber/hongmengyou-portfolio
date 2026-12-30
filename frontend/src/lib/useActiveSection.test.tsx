import { act, fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useActiveSection } from './useActiveSection';

function Probe({ ids }: { ids: string[] }) {
  const active = useActiveSection(ids, true);
  return <div data-testid="active">{active ?? 'none'}</div>;
}

describe('useActiveSection', () => {
  it('stays cleared in the hero, tracks crossed sections, and selects the last section at page bottom', () => {
    vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => {
      cb(0);
      return 1;
    });
    Object.defineProperty(window, 'innerHeight', { value: 900, configurable: true });
    Object.defineProperty(document.documentElement, 'scrollHeight', { value: 3000, configurable: true });
    Object.defineProperty(window, 'scrollY', { value: 0, configurable: true, writable: true });

    let skillsTop = 800;
    let contactTop = 1800;

    render(
      <div>
        <section id="skills" />
        <section id="contact" />
        <Probe ids={['skills', 'contact']} />
      </div>,
    );

    const skills = document.getElementById('skills') as HTMLElement;
    const contact = document.getElementById('contact') as HTMLElement;
    vi.spyOn(skills, 'getBoundingClientRect').mockImplementation(() => ({ top: skillsTop }) as DOMRect);
    vi.spyOn(contact, 'getBoundingClientRect').mockImplementation(() => ({ top: contactTop }) as DOMRect);

    expect(screen.getByTestId('active')).toHaveTextContent('none');

    act(() => {
      Object.defineProperty(window, 'scrollY', { value: 600, configurable: true });
      skillsTop = 200; // <= 900 * 0.35 (315)
      contactTop = 1100;
      fireEvent.scroll(window);
    });
    expect(screen.getByTestId('active')).toHaveTextContent('skills');

    act(() => {
      Object.defineProperty(window, 'scrollY', { value: 2080, configurable: true }); // 900 + 2080 >= 3000 - 48
      skillsTop = -900;
      contactTop = 450; // still below 315px trigger line, but at page bottom
      fireEvent.scroll(window);
    });
    expect(screen.getByTestId('active')).toHaveTextContent('contact');
  });
});

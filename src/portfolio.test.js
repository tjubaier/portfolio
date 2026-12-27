import React from 'react';
import { act, render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import About from './pages/About';
import Experience from './pages/Work';
import Achievements from './pages/CP';
import { Projects, ProjectDetail } from './pages/Projects';
import { projects } from './data/projects';

beforeEach(() => {
  window.matchMedia = jest.fn().mockReturnValue({
    matches: false, addEventListener: jest.fn(), removeEventListener: jest.fn()
  });
});

test('landing page links to contact and each selected project', () => {
  render(<MemoryRouter><Home /></MemoryRouter>);
  expect(screen.getByText('Contact me').getAttribute('href')).toBe('/contact');
  expect(screen.getByRole('heading', { name: 'Tasnim Jubaier' })).toBeTruthy();
  ['smart-city-monitoring', 'commchat-calls', 'game-server'].forEach(slug => {
    const project = projects.find(item => item.slug === slug);
    expect(screen.getByRole('heading', { name: project.name }).closest('a').getAttribute('href'))
      .toBe('/projects/' + project.slug);
  });
});

test('experience includes provided roles and dates', () => {
  render(<MemoryRouter><Experience /></MemoryRouter>);
  ['Turing', 'TigerIT Bangladesh Ltd.', 'SuperAnnotate', 'Outlier', 'CodeMarshal'].forEach(name =>
    expect(screen.getByRole('heading', { name })).toBeTruthy()
  );
  expect(screen.getByText('Jan 2024 – Jul 2026')).toBeTruthy();
  expect(screen.getByText('Sep 2023 – Dec 2023 · Remote')).toBeTruthy();
  expect(screen.getByText('May 2018 – December 2018')).toBeTruthy();
  expect(screen.getByText('Authored several articles on fundamental C programming for the website eshikkha.net.')).toBeTruthy();
});

test('project collection opens a matching detail route', () => {
  render(<MemoryRouter initialEntries={['/projects']}><Routes>
    <Route path="/projects" element={<Projects />} />
    <Route path="/projects/:slug" element={<ProjectDetail />} />
  </Routes></MemoryRouter>);
  fireEvent.click(screen.getByRole('heading', { name: 'Commchat Calls' }).closest('a'));
  expect(screen.getByRole('heading', { name: 'Commchat Calls', level: 1 })).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'What I worked on' })).toBeTruthy();
});

test('about page includes revamped skills, coursework, and university projects', () => {
  render(<MemoryRouter><About /></MemoryRouter>);
  expect(screen.getByRole('heading', { name: 'Languages' })).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'AI & code evaluation' })).toBeTruthy();
  expect(screen.getByText('Operating Systems (DUOS / ARM Cortex-M4)')).toBeTruthy();
  expect(screen.getByText('Database Management Systems-I (CSE2211)')).toBeTruthy();
  ['DUOS24 — Bare-Metal OS Kernel & Bootloader', 'BDMO Relational Database', 'Algorithm Visualization Tool', 'Keep Healthy (Personal Health Assistant)', 'Microcontroller Rubik’s Cube Solver'].forEach(name => {
    expect(screen.getByRole('heading', { name })).toBeTruthy();
  });
});

test('university project case study renders details and diagrams', () => {
  render(<MemoryRouter initialEntries={['/projects/bdmo-database']}><Routes>
    <Route path="/projects/:slug" element={<ProjectDetail />} />
  </Routes></MemoryRouter>);
  expect(screen.getByRole('heading', { name: 'BDMO Relational Database', level: 1 })).toBeTruthy();
  expect(screen.getByText('CSE2211 · Database Management Systems-I')).toBeTruthy();
  expect(screen.getByAltText(/Entity-relationship diagram/i)).toBeTruthy();
});

test('duos24 case study renders kernel highlights without a repository link', () => {
  render(<MemoryRouter initialEntries={['/projects/duos24-os-kernel']}><Routes>
    <Route path="/projects/:slug" element={<ProjectDetail />} />
  </Routes></MemoryRouter>);
  expect(screen.getByRole('heading', { name: 'DUOS24 — Bare-Metal OS Kernel & Bootloader', level: 1 })).toBeTruthy();
  expect(screen.queryByText('View repository on GitHub ↗')).toBeNull();
  expect(screen.getByText(/SVC and PendSV handlers/)).toBeTruthy();
});

test('timeline offers a list view', () => {
  render(<MemoryRouter><Achievements /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: 'Read as list' }));
  expect(screen.getByRole('heading', { name: 'Bogura speed-cubing champion' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Show timeline' })).toBeTruthy();
});

test('reduced motion defaults to the readable timeline', () => {
  window.matchMedia.mockReturnValue({
    matches: true, addEventListener: jest.fn(), removeEventListener: jest.fn()
  });
  render(<MemoryRouter><Achievements /></MemoryRouter>);
  expect(screen.getByRole('heading', { name: 'National math champion' })).toBeTruthy();
  expect(screen.queryByRole('button', { name: 'Show timeline' })).toBeNull();
});

test('timeline navigation selects a milestone and updates the counter', () => {
  render(<MemoryRouter><Achievements /></MemoryRouter>);
  fireEvent.click(screen.getByRole('button', { name: 'Next milestone' }));
  expect(screen.getByLabelText('Milestone 2 of 17')).toBeTruthy();
  fireEvent.click(screen.getByRole('button', { name: '2015 — National math champion, milestone 5' }));
  expect(screen.getByLabelText('Milestone 5 of 17')).toBeTruthy();
  fireEvent.keyDown(screen.getByRole('button', { name: 'Next milestone' }), { key: 'ArrowLeft' });
  expect(screen.getByLabelText('Milestone 4 of 17')).toBeTruthy();
});

test('page scrolling advances the timeline and controls scroll to the selected step', () => {
  let top = 84;
  let time = 0;
  const frames = [];
  const height = jest.spyOn(HTMLElement.prototype, 'offsetHeight', 'get').mockImplementation(function () {
    if (this.classList.contains('runway')) return 2100;
    if (this.classList.contains('stage')) return 500;
    return 0;
  });
  const bounds = jest.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function () {
    return { top: this.classList.contains('runway') ? top : 84, height: 500 };
  });
  const raf = jest.spyOn(window, 'requestAnimationFrame').mockImplementation(callback => {
    frames.push(callback);
    return frames.length;
  });
  const cancel = jest.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});
  const scroll = jest.spyOn(window, 'scrollTo').mockImplementation(() => {});
  const view = render(<MemoryRouter><Achievements /></MemoryRouter>);
  try {
    top = -916;
    fireEvent.scroll(window);
    act(() => {
      for (let i = 0; i < 100 && frames.length; i += 1) {
        time += 16;
        frames.shift()(time);
      }
    });
    expect(screen.getByLabelText('Milestone 11 of 17')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Next milestone' }));
    expect(scroll).toHaveBeenCalledWith(expect.objectContaining({ behavior: 'smooth' }));
  } finally {
    view.unmount();
    height.mockRestore();
    bounds.mockRestore();
    raf.mockRestore();
    cancel.mockRestore();
    scroll.mockRestore();
  }
});

import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import ContactForm from './components/ContactForm';

const fillForm = () => {
  fireEvent.change(screen.getByLabelText('Your name'), { target: { value: 'Jane Smith' } });
  fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'jane@example.com' } });
  fireEvent.change(screen.getByLabelText('Message'), { target: { value: 'I would like to discuss a role.' } });
};

afterEach(() => { jest.restoreAllMocks(); });

test('submits a message and clears the form after success', async () => {
  const fetchMock = jest.spyOn(global, 'fetch').mockResolvedValue({ ok: true, json: async () => ({ ok: true }) });
  render(<ContactForm />);
  fillForm();
  fireEvent.click(screen.getByRole('button', { name: 'Send message' }));
  await screen.findByRole('status');
  expect(JSON.parse(fetchMock.mock.calls[0][1].body).email).toBe('jane@example.com');
  expect(screen.getByLabelText('Message').value).toBe('');
});

test('preserves the message and offers email when delivery fails', async () => {
  jest.spyOn(global, 'fetch').mockResolvedValue({ ok: false, json: async () => ({ error: 'Message delivery is not configured yet.' }) });
  render(<ContactForm />);
  fillForm();
  fireEvent.click(screen.getByRole('button', { name: 'Send message' }));
  await screen.findByRole('alert');
  expect(screen.getByLabelText('Message').value).toBe('I would like to discuss a role.');
  expect(screen.getByText('Open in your email app ↗').getAttribute('href')).toMatch(/^mailto:/);
});

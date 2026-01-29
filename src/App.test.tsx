import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the Under 30 AI page shell', async () => {
  const peopleApi = {
    personList: {
      count: 1,
      personsLists: [
        {
          position: 1,
          uri: 'demo-person',
          title: 'Founder',
          organization: 'Demo Org',
          person: { name: 'Demo Person', uri: 'demo-person', squareImage: '' },
        },
      ],
    },
  };

  const payloadApi = {
    introBlock: [
      {
        title: 'AI',
        subtitle: 'Automating the way we live, work and create',
        HeroImage: '',
      },
    ],
    featuredHonorees: [],
    allstars: [],
    judges: [],
    featuredArticles: [],
    credits: [],
  };

  const fetchMock = jest.fn(async (input: RequestInfo | URL) => {
    const url = String(input);
    const isPeople = url.includes('/forbesapi/person/');
    const body = isPeople ? peopleApi : payloadApi;
    return {
      ok: true,
      json: async () => body,
    } as Response;
  });

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (globalThis as any).fetch = fetchMock;

  render(<App />);
  const heading = await screen.findByRole('heading', { level: 1, name: /ai/i });
  expect(heading).toBeInTheDocument();
});

jest.mock('@/components/animated-icon', () => ({
  AnimatedIcon: () => null,
  AnimatedSplashOverlay: () => null,
}));

import { render, screen } from '@testing-library/react-native';
import HomeScreen from '@/app/index';

describe('Home screen', () => {
  it('renders the Expo starter screen', async () => {
    await render(<HomeScreen />);

    expect(await screen.findByText(/Welcome to\s*Expo/)).toBeTruthy();
  });
});


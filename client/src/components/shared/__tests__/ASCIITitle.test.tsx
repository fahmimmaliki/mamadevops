import { render } from '@/__tests__/test-utils';
import { ASCIITitle } from '../ASCIITitle';

describe('ASCIITitle', () => {
  it('renders the ASCII art title in a <pre> after mount', () => {
    const { container } = render(<ASCIITitle />);
    const pre = container.querySelector('pre');

    expect(pre).not.toBeNull();
    // bottom row of the "MAMADEVOPS" ASCII art
    expect(pre?.textContent).toContain('|___|\\__/|___|(___/    \\___)');
    expect(pre?.textContent?.split('\n').length).toBeGreaterThan(5);
  });
});

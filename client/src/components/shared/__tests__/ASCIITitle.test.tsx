import { render } from '@/__tests__/test-utils';
import { ASCIITitle } from '../ASCIITitle';

describe('ASCIITitle', () => {
  it('should render mamadevops title for non-fahru.me host', () => {
    Object.defineProperty(window, 'location', {
      value: { host: 'mamadevops.com' },
      writable: true,
    });
    const { container } = render(<ASCIITitle />);
    expect(container.textContent).toContain('mamadevops');
  });

  it('should render fmaliki title for fahru.me host', () => {
    Object.defineProperty(window, 'location', {
      value: { host: 'fahru.me' },
      writable: true,
    });
    const { container } = render(<ASCIITitle />);
    expect(container.textContent).toContain('fmaliki');
  });
});
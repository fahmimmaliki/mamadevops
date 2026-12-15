import { act, renderHook } from '@testing-library/react';
import useIsTouchDevice from '../useIsTouchDevice';

function mockPrimaryInput(isFinger: boolean) {
  const listeners = new Set<() => void>();
  let matches = isFinger;
  window.matchMedia = jest.fn().mockImplementation((query: string) => ({
    get matches() {
      return query === '(hover: none) and (pointer: coarse)' && matches;
    },
    media: query,
    addEventListener: (_: string, cb: () => void) => listeners.add(cb),
    removeEventListener: (_: string, cb: () => void) => listeners.delete(cb),
  }));
  return (next: boolean) => {
    matches = next;
    listeners.forEach((cb) => cb());
  };
}

describe('useIsTouchDevice', () => {
  it('is true when the primary input is a finger (phone/tablet)', () => {
    mockPrimaryInput(true);
    expect(renderHook(() => useIsTouchDevice()).result.current).toBe(true);
  });

  it('is false for a touchscreen laptop (touch events, but mouse/trackpad primary)', () => {
    mockPrimaryInput(false);
    (window as unknown as { ontouchstart: null }).ontouchstart = null;
    expect(renderHook(() => useIsTouchDevice()).result.current).toBe(false);
  });

  it('updates when the primary input changes', () => {
    const setFinger = mockPrimaryInput(false);
    const { result } = renderHook(() => useIsTouchDevice());
    act(() => setFinger(true));
    expect(result.current).toBe(true);
  });
});

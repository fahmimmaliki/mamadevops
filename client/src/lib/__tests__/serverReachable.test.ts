import { serverReachable } from '../serverReachable';

// Mock XMLHttpRequest
const mockXHR = {
  open: jest.fn(),
  send: jest.fn(),
  status: 200,
};

global.XMLHttpRequest = jest.fn(() => mockXHR) as any;

// Mock window.location.hostname
const originalHostname = window.location.hostname;
beforeAll(() => {
  Object.defineProperty(window.location, 'hostname', {
    writable: true,
    value: 'example.com',
  });
});

afterAll(() => {
  window.location.hostname = originalHostname;
});

describe('serverReachable', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return true for localhost', () => {
    window.location.hostname = 'localhost';
    expect(serverReachable()).toBe(true);
  });

  it('should return true for 0.0.0.0', () => {
    window.location.hostname = '0.0.0.0';
    expect(serverReachable()).toBe(true);
  });

  it('should return true for 127.0.0.1', () => {
    window.location.hostname = '127.0.0.1';
    expect(serverReachable()).toBe(true);
  });

  it('should return true for successful request', () => {
    window.location.hostname = 'example.com';
    mockXHR.status = 200;
    expect(serverReachable()).toBe(true);
  });

  it('should return false for failed request', () => {
    window.location.hostname = 'example.com';
    mockXHR.send = jest.fn(() => { throw new Error('Network error'); });
    expect(serverReachable()).toBe(false);
  });
});
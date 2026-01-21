import { describe, expectTypeOf, it } from 'vitest';

import type { ClerkProvider } from '../ClerkProvider';

type ClerkProviderProps = Parameters<typeof ClerkProvider>[0];

describe('ClerkProvider', () => {
  describe('Type tests', () => {
    describe('publishableKey', () => {
      it('expects children as the minimum accepted case', () => {
        expectTypeOf({ children: '' }).toMatchTypeOf<ClerkProviderProps>();
      });

      it('does not error if no publishableKey', () => {
        expectTypeOf({ children: '' }).toMatchTypeOf<ClerkProviderProps>();
      });
    });
  });

  describe('ui', () => {
    const defaultProps = { children: '' };

    it('accepts false to disable UI loading', () => {
      expectTypeOf({ ...defaultProps, ui: false as const }).toMatchTypeOf<ClerkProviderProps>();
    });

    it('accepts undefined for default UI loading', () => {
      expectTypeOf({ ...defaultProps, ui: undefined }).toMatchTypeOf<ClerkProviderProps>();
    });

    it('accepts object with url and version options', () => {
      expectTypeOf({ ...defaultProps, ui: { url: 'https://custom.com/ui.js' } }).toMatchTypeOf<ClerkProviderProps>();
      expectTypeOf({ ...defaultProps, ui: { version: '1.0.0' } }).toMatchTypeOf<ClerkProviderProps>();
      expectTypeOf({
        ...defaultProps,
        ui: { url: 'https://custom.com/ui.js', version: '1.0.0' },
      }).toMatchTypeOf<ClerkProviderProps>();
    });

    it('accepts empty object', () => {
      expectTypeOf({ ...defaultProps, ui: {} }).toMatchTypeOf<ClerkProviderProps>();
    });
  });

  describe('children', () => {
    it('errors if no children', () => {
      expectTypeOf({}).not.toMatchTypeOf<ClerkProviderProps>();
    });
  });
});

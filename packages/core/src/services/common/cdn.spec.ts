import {
  DEFAULT_EXPR_EVAL_VERSION,
  DEFAULT_HOWLER_VERSION,
  DEFAULT_JSONATA_VERSION,
  DEFAULT_MERMAID_VERSION,
  DEFAULT_REMARKABLE_VERSION,
  DEFAULT_VIDEOJS_VERSION,
  getExprEvalSrc,
  getHowlerSrc,
  getJsonataSrc,
  getMermaidSrc,
  getRemarkableSrc,
  getVideojsSrc,
  resolveCdnScriptSrc,
} from './cdn'

describe('cdn helpers', () => {
  describe('resolveCdnScriptSrc', () => {
    it('builds a jsDelivr URL with trimmed version', () => {
      expect(
        resolveCdnScriptSrc('jsonata', ' 2.3.0 ', 'jsonata.min.js'),
      ).toBe(
        'https://cdn.jsdelivr.net/npm/jsonata@2.3.0/jsonata.min.js',
      )
    })

    it('supports prerelease and tag versions', () => {
      expect(
        resolveCdnScriptSrc(
          'remarkable',
          '2.0.1-beta.1_rc',
          'dist/remarkable.min.js',
        ),
      ).toBe(
        'https://cdn.jsdelivr.net/npm/remarkable@2.0.1-beta.1_rc/dist/remarkable.min.js',
      )
    })

    it('returns trimmed customSrc when provided', () => {
      expect(
        resolveCdnScriptSrc(
          'jsonata',
          '2.3.0',
          'jsonata.min.js',
          '  /assets/vendor/jsonata.min.js  ',
        ),
      ).toBe('/assets/vendor/jsonata.min.js')
    })

    it('ignores blank customSrc and falls back to versioned CDN URL', () => {
      expect(
        resolveCdnScriptSrc(
          'jsonata',
          '2.3.0',
          'jsonata.min.js',
          '   ',
        ),
      ).toBe(
        'https://cdn.jsdelivr.net/npm/jsonata@2.3.0/jsonata.min.js',
      )
    })

    it('returns customSrc without validating version when customSrc is set', () => {
      expect(
        resolveCdnScriptSrc(
          'jsonata',
          '../bad',
          'jsonata.min.js',
          'https://cdn.example.com/jsonata.js',
        ),
      ).toBe('https://cdn.example.com/jsonata.js')
    })

    it.each([
      '',
      '   ',
      '1.0.0/../../evil',
      '1.0.0?foo=bar',
      '1.0.0#hash',
      '1.0.0@evil',
      '1.0.0\\evil',
      '1.0.0 evil',
    ])('throws on invalid version %j', invalidVersion => {
      expect(() =>
        resolveCdnScriptSrc(
          'expr-eval-fork',
          invalidVersion,
          'dist/bundle.min.js',
        ),
      ).toThrow(/Invalid CDN version/)
    })
  })

  describe('package convenience helpers', () => {
    it('returns default jsDelivr URLs', () => {
      expect(getExprEvalSrc()).toBe(
        `https://cdn.jsdelivr.net/npm/expr-eval-fork@${DEFAULT_EXPR_EVAL_VERSION}/dist/bundle.min.js`,
      )
      expect(getJsonataSrc()).toBe(
        `https://cdn.jsdelivr.net/npm/jsonata@${DEFAULT_JSONATA_VERSION}/jsonata.min.js`,
      )
      expect(getRemarkableSrc()).toBe(
        `https://cdn.jsdelivr.net/npm/remarkable@${DEFAULT_REMARKABLE_VERSION}/dist/remarkable.min.js`,
      )
      expect(getHowlerSrc()).toBe(
        `https://cdn.jsdelivr.net/npm/howler@${DEFAULT_HOWLER_VERSION}/dist/howler.core.min.js`,
      )
      expect(getMermaidSrc()).toBe(
        `https://cdn.jsdelivr.net/npm/mermaid@${DEFAULT_MERMAID_VERSION}/dist/mermaid.min.js`,
      )
      expect(getVideojsSrc()).toBe(
        `https://cdn.jsdelivr.net/npm/@videojs/cdn@${DEFAULT_VIDEOJS_VERSION}/video.js`,
      )
    })

    it('supports custom versions', () => {
      expect(getExprEvalSrc(undefined, '2.0.3')).toBe(
        'https://cdn.jsdelivr.net/npm/expr-eval-fork@2.0.3/dist/bundle.min.js',
      )
      expect(getJsonataSrc(undefined, '2.1.0')).toBe(
        'https://cdn.jsdelivr.net/npm/jsonata@2.1.0/jsonata.min.js',
      )
      expect(getRemarkableSrc(undefined, '2.0.0')).toBe(
        'https://cdn.jsdelivr.net/npm/remarkable@2.0.0/dist/remarkable.min.js',
      )
      expect(getHowlerSrc(undefined, '2.2.4')).toBe(
        'https://cdn.jsdelivr.net/npm/howler@2.2.4/dist/howler.core.min.js',
      )
      expect(getMermaidSrc(undefined, '11.3.0')).toBe(
        'https://cdn.jsdelivr.net/npm/mermaid@11.3.0/dist/mermaid.min.js',
      )
      expect(getVideojsSrc(undefined, '10.9.0', 'video-neutral')).toBe(
        'https://cdn.jsdelivr.net/npm/@videojs/cdn@10.9.0/video-neutral.js',
      )
    })

    it('prefers custom src over version', () => {
      expect(
        getExprEvalSrc(
          'https://static.example.com/expr-eval.js',
          '2.0.3',
        ),
      ).toBe('https://static.example.com/expr-eval.js')
      expect(
        getJsonataSrc(
          'https://static.example.com/jsonata.js',
          '2.1.0',
        ),
      ).toBe('https://static.example.com/jsonata.js')
      expect(
        getRemarkableSrc(
          'https://static.example.com/remarkable.js',
          '2.0.0',
        ),
      ).toBe('https://static.example.com/remarkable.js')
      expect(
        getHowlerSrc('https://static.example.com/howler.js', '2.2.4'),
      ).toBe('https://static.example.com/howler.js')
      expect(
        getMermaidSrc('https://static.example.com/mermaid.js', '11.3.0'),
      ).toBe('https://static.example.com/mermaid.js')
      expect(
        getVideojsSrc(
          'https://static.example.com/videojs.js',
          '10.9.0',
          '../bad',
        ),
      ).toBe('https://static.example.com/videojs.js')
    })

    it('throws on invalid Video.js preset', () => {
      expect(() =>
        getVideojsSrc(undefined, '10.10.0', '../evil'),
      ).toThrow(/Invalid Video.js preset/)
    })
  })
})

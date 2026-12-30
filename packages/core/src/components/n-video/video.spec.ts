jest.mock('../../services/data/evaluate.worker')
jest.mock('../../services/common/logging')

import { newSpecPage } from '@stencil/core/testing'
import { videoStateDispose } from './services/state'
import { NVideo } from './video'

describe('n-video', () => {
  afterEach(() => {
    videoStateDispose()
  })
  it('enables video', async () => {
    const page = await newSpecPage({
      components: [NVideo],
      html: `<n-video><video></video></n-video>`,
    })
    expect(page.root).toEqualHtml(`
      <n-video>
      <video></video>
      </n-video>
    `)

    page.root?.remove()
  })

  it('starts the timer of a plain video, without configuration', async () => {
    const page = await newSpecPage({
      components: [NVideo],
      html: `<n-video><video></video></n-video>`,
    })
    page.root
      ?.querySelector('video')
      ?.dispatchEvent(new CustomEvent('loadedmetadata'))
    expect((page.root as HTMLNVideoElement).timer).toBeDefined()
    page.root?.remove()
  })

  it('auto-loads Video.js 10 from jsDelivr when wrapping <video-player>', async () => {
    const page = await newSpecPage({
      components: [NVideo],
      html: `
        <n-video>
          <video-player>
            <video-skin>
              <video src="/demo.mp4" playsinline></video>
            </video-skin>
          </video-player>
        </n-video>
      `,
    })

    const ref = page.root?.querySelector('n-content-reference')
    expect(ref).not.toBeNull()
    expect(ref?.getAttribute('script-src')).toBe(
      'https://cdn.jsdelivr.net/npm/@videojs/cdn@10.10.0/video.js',
    )

    const video = page.root?.querySelector('video')
    video?.dispatchEvent(new CustomEvent('loadedmetadata'))
    expect((page.root as HTMLNVideoElement).timer).toBeDefined()

    page.root?.remove()
  })

  it('supports configurable videojs-version, videojs-skin, and videojs-src', async () => {
    const pageVersion = await newSpecPage({
      components: [NVideo],
      html: `
        <n-video videojs-version="10.9.0" videojs-skin="video-neutral">
          <video-player>
            <video-neutral-skin>
              <video src="/demo.mp4"></video>
            </video-neutral-skin>
          </video-player>
        </n-video>
      `,
    })

    expect(
      pageVersion.root
        ?.querySelector('n-content-reference')
        ?.getAttribute('script-src'),
    ).toBe(
      'https://cdn.jsdelivr.net/npm/@videojs/cdn@10.9.0/video-neutral.js',
    )
    pageVersion.root?.remove()

    const pageCustom = await newSpecPage({
      components: [NVideo],
      html: `
        <n-video videojs-src="/vendor/videojs/video.js">
          <video-player>
            <video-skin>
              <video src="/demo.mp4"></video>
            </video-skin>
          </video-player>
        </n-video>
      `,
    })

    expect(
      pageCustom.root
        ?.querySelector('n-content-reference')
        ?.getAttribute('script-src'),
    ).toBe('/vendor/videojs/video.js')
    pageCustom.root?.remove()
  })
})

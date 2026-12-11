import { toNetInput } from '../../../src/dom/toNetInput';

describe('toNetInput with video', () => {

  it('waits for a video to become playable', async () => {
    const video = document.createElement('video')
    video.preload = 'auto'
    expect(video.readyState).toBe(video.HAVE_NOTHING)

    const input = toNetInput(video)
    video.src = '/base/test/media/video.mp4'

    const netInput = await input
    expect(netInput.inputDimensions).toEqual([[video.videoHeight, video.videoWidth, 3]])
    expect(video.videoWidth).toBeGreaterThan(0)
  }, 5000)

})

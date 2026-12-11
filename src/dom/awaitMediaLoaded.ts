import { env } from '../env';
import { isMediaLoaded } from './isMediaLoaded';

export function awaitMediaLoaded(media: HTMLImageElement | HTMLVideoElement | HTMLCanvasElement) {

  return new Promise((resolve, reject) => {
    const { Canvas, Video } = env.getEnv()
    if (media instanceof Canvas || isMediaLoaded(media)) {
      return resolve()
    }

    const loadEvent = media instanceof Video ? 'canplay' : 'load'

    function onLoad(e: Event) {
      if (!e.currentTarget) return
      e.currentTarget.removeEventListener(loadEvent, onLoad)
      e.currentTarget.removeEventListener('error', onError)
      resolve(e)
    }

    function onError(e: Event) {
      if (!e.currentTarget) return
      e.currentTarget.removeEventListener(loadEvent, onLoad)
      e.currentTarget.removeEventListener('error', onError)
      reject(e)
    }

    media.addEventListener(loadEvent, onLoad)
    media.addEventListener('error', onError)
  })
}
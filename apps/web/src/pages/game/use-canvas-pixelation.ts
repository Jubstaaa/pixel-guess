import type { Difficulty, ImageType } from '@pixel-guess/shared'

import {
    computeBlockSize,
    DIFFICULTY_CONFIG,
    getImagePath,
    MAX_COUNT,
} from '@pixel-guess/shared'
import {
    useCallback,
    useEffect,
    useLayoutEffect,
    useRef,
    useState,
} from 'react'

interface DecodedImage {
    image: HTMLImageElement
    url: string
}

export const useCanvasPixelation = (
    imageUrl: null | string,
    count: number,
    difficulty: Difficulty,
    imageType: ImageType = 'character'
) => {
    const canvasRef = useRef<HTMLCanvasElement>(null)
    const [decoded, setDecoded] = useState<DecodedImage | null>(null)
    const [failedUrl, setFailedUrl] = useState<null | string>(null)
    const [loadAttempt, setLoadAttempt] = useState(0)

    useEffect(() => {
        if (!imageUrl) {
            return
        }

        let isStale = false
        const img = new Image()

        img.onload = () => {
            if (!isStale) {
                setDecoded({ image: img, url: imageUrl })
            }
        }

        img.onerror = () => {
            if (!isStale) {
                setFailedUrl(imageUrl)
            }
        }

        img.src = getImagePath(imageUrl)

        return () => {
            isStale = true
        }
    }, [imageUrl, loadAttempt])

    const current = decoded?.url === imageUrl ? decoded : null

    useLayoutEffect(() => {
        const canvas = canvasRef.current

        if (!current || !canvas) {
            return
        }

        const ctx = canvas.getContext('2d', { willReadFrequently: true })
        const { image, url } = current

        if (!ctx || !image.width || !image.height) {
            setFailedUrl(url)

            return
        }

        try {
            drawRound({ canvas, count, ctx, difficulty, image, imageType })
        } catch (error) {
            if (!(error instanceof DOMException)) {
                throw error
            }

            // eslint-disable-next-line react-hooks/set-state-in-effect -- canvas taint is only detectable while drawing, so the failure has to be reported from this effect
            setFailedUrl(url)
        }
    }, [current, count, difficulty, imageType])

    const retry = useCallback(() => {
        setFailedUrl(null)
        setLoadAttempt(attempt => attempt + 1)
    }, [])

    const hasError = imageUrl !== null && failedUrl === imageUrl

    return {
        canvasRef,
        hasError,
        isImageLoaded: current !== null && !hasError,
        retry,
    }
}

interface DrawRoundOptions {
    canvas: HTMLCanvasElement
    count: number
    ctx: CanvasRenderingContext2D
    difficulty: Difficulty
    image: HTMLImageElement
    imageType: ImageType
}

interface PixelationOptions {
    blockSize: number
    ctx: CanvasRenderingContext2D
    grayscale: boolean
    height: number
    width: number
}

const drawRound = ({
    canvas,
    count,
    ctx,
    difficulty,
    image,
    imageType,
}: DrawRoundOptions) => {
    const maxSize = 400
    const aspect = image.width / image.height
    const width = aspect >= 1 ? maxSize : Math.round(maxSize * aspect)
    const height = aspect >= 1 ? Math.round(maxSize / aspect) : maxSize

    canvas.width = width
    canvas.height = height

    const { grayscale } = DIFFICULTY_CONFIG[difficulty]

    ctx.clearRect(0, 0, width, height)
    ctx.drawImage(image, 0, 0, width, height)

    if (count === MAX_COUNT) {
        if (grayscale) {
            applyGrayscale(ctx, width, height)
        }

        return
    }

    const blockSize = computeBlockSize(
        count,
        difficulty,
        Math.min(width, height),
        imageType
    )

    applyPixelation({ blockSize, ctx, grayscale, height, width })
}

const applyGrayscale = (
    ctx: CanvasRenderingContext2D,
    width: number,
    height: number
) => {
    const imageData = ctx.getImageData(0, 0, width, height)
    const { data } = imageData

    for (let i = 0; i < data.length; i += 4) {
        const avg =
            ((data[i] ?? 0) + (data[i + 1] ?? 0) + (data[i + 2] ?? 0)) / 3

        data[i] = data[i + 1] = data[i + 2] = avg
    }

    ctx.putImageData(imageData, 0, 0)
}

const applyPixelation = ({
    blockSize,
    ctx,
    grayscale,
    height,
    width,
}: PixelationOptions) => {
    const imageData = ctx.getImageData(0, 0, width, height)
    const { data } = imageData

    ctx.clearRect(0, 0, width, height)

    for (let y = 0; y < height; y += blockSize) {
        for (let x = 0; x < width; x += blockSize) {
            const centerX = Math.min(x + Math.floor(blockSize / 2), width - 1)
            const centerY = Math.min(y + Math.floor(blockSize / 2), height - 1)
            const i = (centerY * width + centerX) * 4

            let b = data[i + 2] ?? 0,
                g = data[i + 1] ?? 0,
                r = data[i] ?? 0
            const a = data[i + 3] ?? 0

            if (grayscale) {
                const avg = (r + g + b) / 3

                r = g = b = avg
            }

            ctx.fillStyle = `rgba(${r},${g},${b},${a / 255})`
            ctx.fillRect(x, y, blockSize, blockSize)
        }
    }
}

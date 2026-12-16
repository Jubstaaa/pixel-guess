export const AD_CLIENT = 'ca-pub-5250650495212334'

const AD_SCRIPT = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${AD_CLIENT}`

let loading: Promise<boolean> | undefined

export const loadAdScript = () =>
    (loading ??= new Promise(resolve => {
        const script = document.createElement('script')

        script.async = true
        script.crossOrigin = 'anonymous'
        script.src = AD_SCRIPT
        script.addEventListener('load', () => {
            resolve(true)
        })
        script.addEventListener('error', () => {
            resolve(false)
        })
        document.head.append(script)
    }))

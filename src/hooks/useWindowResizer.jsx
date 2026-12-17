import { useEffect, useRef, useMemo, useLayoutEffect } from 'react'

export default function useWindowResizer(
    spawnedTab,
    resizeMode, 
    setResizeMode,
    resizeColData,
    setResizeColData,
    setResizeRowData,
    refMainWindow,
    windowRoot,
    rootSizeWidth,
    rootSizeHeight,
    toggleMenu,
    toggleWindow,
    setToggleMobileLayout,
    setToggleWindow,
    setShowArrows
) {

    const navHeight = useRef(0)
    const rootBorder = 8 /* border */
    const navWidth = useRef(0)
    navWidth.current = useMemo(() => document.querySelector(".leftMenu")?.clientWidth ?? 0, [toggleMenu])

    function colResizeHandler(cx) {

        function navArrowResizeHandler(cx) {
            if (cx < (rootSizeWidth.current*0.10) && setShowArrows([true, false])) return
            if (cx > (rootSizeWidth.current*0.88) && setShowArrows([false, true])) return
            if (cx > (rootSizeWidth.current*0.10) && cx < (rootSizeWidth.current*0.88) && setShowArrows([false, false])) return 
        }
        navArrowResizeHandler(cx)
        toggleLayoutHandler()
        setResizeColData(prev =>
            prev
                /* .with(index, value) replace value by index from array */
                .with(0, `${Math.max(0, Math.min(rootSizeWidth.current-rootBorder,(cx)))}px`)
                .with(2, `${Math.min(rootSizeWidth.current, Math.max(8, (rootSizeWidth.current - cx - (rootBorder-2))))}px`)
        )
    }

    function toggleLayoutHandler() {
        if (refMainWindow?.current?.offsetWidth < 800) {
            setToggleMobileLayout(true)
        } else {
            setToggleMobileLayout(false)
        }
    }

    function windowResizeHandler() {

        const _total = resizeColData.reduce((accumulator, currentValue) => accumulator + parseFloat(currentValue), 0);
        /* get percentage from left and right window */
        const _colleft = (parseFloat(resizeColData[0]))/(_total / 100)
        const _colright = (parseFloat(resizeColData[2]))/(_total / 100)
        
        /* refresh root window size */
        rootSizeWidth.current = window.innerWidth - (toggleMenu ? "255" : "0")

        /* insert */
        setResizeColData(prev =>
            prev
                .with(0, `${(rootSizeWidth.current*(_colleft/100))}px`)
                .with(2, `${(rootSizeWidth.current*(_colright/100))}px`)
            )
    }

    function rowResizeHandler(cy) {
        setResizeRowData(prev =>
            prev
                /* .with(index, value) replace value by index from array */
                .with(0, `${Math.max(0, Math.min(rootSizeHeight.current-navHeight.current, (cy-navHeight.current)))}px`)
                .with(2, `${Math.min(rootSizeHeight.current-navHeight.current, Math.max(0, (rootSizeHeight.current - cy )))}px`)
        )
    }

    function pointermove(e) {

        if (e.buttons !== 1 ) {
            setResizeMode(null)
            return
        }
        if (resizeMode === 'col') {
            colResizeHandler(e.clientX - (toggleMenu ? 255 : 0))

        }
        if (resizeMode === 'row') {
            rowResizeHandler(e.clientY)
        }
    }


    /* Window Resize Handler */
    useEffect(() => {

        if (!resizeMode) return
        document.addEventListener('pointermove', pointermove)
        /* Touchscreen  */
        if (window.matchMedia('(pointer: coarse)').matches) { 
            /* by releasing the finger from the touchscreen, e.buttons remains 1. */
            document.addEventListener('pointerup', (() => setResizeMode(null)));
        }
        
        return () => {
            document.removeEventListener('pointermove', pointermove)
            document.removeEventListener('pointerup', pointermove)
        }
    }, [resizeMode])


    /* Window Browser Resize Handler. */
    useEffect(() => {
        /* 
        * setTimeout() => {code}, <timeout>)
        * execute after timeout without blocking main thread. 
        * assigning a variable is optional and it can be used to abort
        * or reset timer. In our case, we clear the timer. 
        *   
        */
        function resizeHandler() {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                windowResizeHandler()
                toggleLayoutHandler()
            }, 150);
        }

        let resizeTimeout;
        window.addEventListener('resize', resizeHandler)

        return () => {
            window.removeEventListener('resize', resizeHandler)
        }

    }, [windowResizeHandler, ""])
    

    useLayoutEffect(() => {
        navHeight.current = window.document.querySelector('nav').offsetHeight
        toggleLayoutHandler()
    }, [])



    useLayoutEffect(() => {
        if (!toggleWindow) return
        /*rootSizeWidth.current += (toggleMenu ? -255 : 255) */
        windowResizeHandler()

    }, [toggleMenu])

    /* round nav bar || toggle close button after loading from session */
    useLayoutEffect(() => {
        if (spawnedTab.length === 0) {
            setToggleWindow(false)
            if (!toggleMenu && toggleWindow) {
                windowResizeHandler()
                rootSizeWidth.current -= 255
            }

        } else {
            setToggleWindow(true)
            if (spawnedTab.length === 1) {
                windowResizeHandler()
            }
        }
    }, [spawnedTab, ""])


}
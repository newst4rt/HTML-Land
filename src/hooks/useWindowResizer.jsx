import { useEffect, useRef, useMemo, useLayoutEffect } from 'react'

export default function useWindowResizer(
    spawnedTab,
    resizeMode, 
    setResizeMode,
    resizeColData,
    resizeRowData,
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
    setShowArrows,
    initResizer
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
        rootSizeWidth.current = windowRoot.current.clientWidth;
        navArrowResizeHandler(cx)
        toggleLayoutHandler()
        setResizeColData(prev =>
            prev
                /* .with(index, value) replace value by index from array */
                .with(0, `${Math.max(0, Math.min(rootSizeWidth.current-rootBorder,(cx)))}px`)
                .with(2, `${Math.min(rootSizeWidth.current, Math.max(0, (rootSizeWidth.current - cx - rootBorder)))}px`)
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

        const _coltotal = resizeColData.reduce((accumulator, currentValue) => accumulator + parseFloat(currentValue), 0);
        const _rowtotal = resizeRowData.reduce((accumulator, currentValue) => accumulator + parseFloat(currentValue), 0);
        
        rootSizeWidth.current = window.innerWidth - (toggleMenu ? "255" : "0") 
        if (Math.abs(_coltotal - rootSizeWidth.current) > 3) {
                /* get percentage from left and right window */
            const _colleft = (parseFloat(resizeColData[0]))/(_coltotal / 100)
            const _colright = (parseFloat(resizeColData[2]))/(_coltotal / 100)

                /* insert */
            setResizeColData(prev =>
                prev
                .with(0, `${(rootSizeWidth.current*(_colleft/100))}px`)
                .with(2, `${(rootSizeWidth.current*(_colright/100))}px`)
            )
        }

        rootSizeHeight.current = window.innerHeight - navHeight.current
        if (Math.abs(_rowtotal - rootSizeHeight.current) > 3) {
                /* Row */
            const _rowup = (parseFloat(resizeRowData[0]))/(_rowtotal / 100)
            const _rowdown = (parseFloat(resizeRowData[2]))/(_rowtotal / 100)

                /* insert */
            setResizeRowData(prev =>
                prev
                    .with(0, `${(rootSizeHeight.current*(_rowup/100))}px`)
                    .with(2, `${(rootSizeHeight.current*(_rowdown/100))}px`)
            )
        }
    }

    function rowResizeHandler(cy) {
        
        rootSizeHeight.current = windowRoot.current.clientHeight;
        setResizeRowData(prev =>
            prev
                /* .with(index, value) replace value by index from array */
                .with(0, `${Math.max(0, Math.min(rootSizeHeight.current-6,(cy-navHeight.current-4)))}px`)
                .with(2, `${Math.min(rootSizeHeight.current-navHeight.current-6, Math.max(0, (rootSizeHeight.current - cy + navHeight.current - 4)))}px`)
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
            rowResizeHandler(parseFloat(e.clientY))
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
    
    /* 
     * useLayoutEffect executes after dom-commit and before browser-paint
     * convert values from resize(Col|Row)Data to pixel values after rootWindow spawn.
    */
    useLayoutEffect(() => {
        if (!toggleWindow || initResizer.current) return
        initResizer.current = true
        rootSizeWidth.current = windowRoot.current.clientWidth;
        rootSizeHeight.current = windowRoot.current.clientHeight;
        setResizeColData([(rootSizeWidth.current-rootBorder)/2+"px", "6px", (rootSizeWidth.current-rootBorder)/2+"px"])
        setResizeRowData([(rootSizeHeight.current-8)/2+"px", "6px", (rootSizeHeight.current-8)/2+"px"])
    }, [toggleWindow])

    useLayoutEffect(() => {
        if (!toggleWindow) return
        windowResizeHandler()
    }, [toggleMenu])

    useLayoutEffect(() => {
        navHeight.current = window.document.querySelector('nav').offsetHeight
        toggleLayoutHandler()
    }, [])


    /* round nav bar || toggle close button after loading from session */
    useLayoutEffect(() => {
        if (spawnedTab.length === 0) {
            setToggleWindow(false)
            if (!toggleMenu && toggleWindow) {
                windowResizeHandler()
                rootSizeWidth.current -= 255
            }
        } else if (!toggleWindow) {
            rootSizeWidth.current = windowRoot.current.clientWidth;
            rootSizeHeight.current = windowRoot.current.clientHeight;
            setToggleWindow(true)
            /*
            if (spawnedTab.length === 1) {
                windowResizeHandler()
            }
                */
        }
    }, [spawnedTab, ""])


}
import { useEffect, useRef, useMemo } from 'react'

export default function useWindowResizer(
    resizeMode, 
    setResizeMode,
    resizeColData,
    setResizeColData,
    setResizeRowData,
    refMainWindow,
    windowRoot,
    rootSizeWidth,
    rootSizeHeight,
    windowWidth,
    toggleMenu,
    toggleWindow,
    setToggleMobileLayout,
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
                /* %-Formula
                .with(0, `${toggleMenu ? ((cx-255)/(rootSizeWidth.current/100)) : (cx)/(rootSizeWidth.current/100)}%`)
                .with(2, `${toggleMenu ? (rootSizeWidth.current - cx + 255)/(rootSizeWidth.current/100) : (rootSizeWidth.current - cx)/(rootSizeWidth.current/100)}%`)
                */
        )
        
    }

    function toggleLayoutHandler() {
        if (refMainWindow?.current?.offsetWidth < 800) {
            setToggleMobileLayout(true)
        } else {
            setToggleMobileLayout(false)
        }


    }

    function handleNavWindowSize() {
        
        /* get percentage from left and right window */
        const _colleft = (parseFloat(resizeColData[0]))/(rootSizeWidth.current / 100)
        const _colright = (parseFloat(resizeColData[2]))/(rootSizeWidth.current / 100)
        
        /* refresh root window size */
        
        rootSizeWidth.current += (toggleMenu ? -255 : 255)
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

    function pointerEnd() {
        /*
          * by releasing the finger from the touchscreen, e.buttons remains 1.
          * as for this reason, 
        */
        setResizeMode(null)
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

    useEffect(() => {

        navHeight.current = window.document.querySelector('nav').offsetHeight
        toggleLayoutHandler()
    }, [])

    /* Window Resize Handler */
    useEffect(() => {

        if (!resizeMode) return

        document.addEventListener('pointermove', pointermove)
        /* Touchscreen  */
        if (window.matchMedia('(pointer: coarse)').matches) { 
            document.addEventListener('pointerup', pointerEnd);
        }
        
        return () => {
            document.removeEventListener('pointermove', pointermove)
            document.removeEventListener('pointerup', pointermove)
        }
    }, [resizeMode])

    useEffect(() => {
        if (!toggleWindow) return
        /*rootSizeWidth.current += (toggleMenu ? -255 : 255) */
        handleNavWindowSize(resizeColData)

    }, [toggleMenu])

    /* rollback when browser window has been resized. */
    useEffect(() => {
        /* 
        * setTimeout() => {code}, <timeout>)
        * execute after timeout without blocking main thread. 
        * assigning a variable is optional, and it can be used to abort
        * or reset timer. In our case, we clear the timer. 
        *   
        */
        function resizeHandler() {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                rootSizeWidth.current = windowRoot.current.offsetWidth
                rootSizeHeight.current = windowRoot.current.offsetHeight
                windowWidth.current = ((rootSizeWidth.current-(toggleMenu ? 127.5 : 0))/2)-3
                toggleLayoutHandler()
                setResizeColData([((rootSizeWidth.current-(toggleMenu ? 127.5 : 0))/2)-3+"px", "6px", ((rootSizeWidth.current-(toggleMenu ? 127.5 : 0))/2)-3+"px"])
                setResizeRowData([(rootSizeHeight.current/2)-3+"px", "6px", (rootSizeHeight.current/2)-3+"px"])
                setShowArrows([false, false])
            }, 150);
        }

        let resizeTimeout;
        window.addEventListener('resize', resizeHandler)

        return () => {
            window.removeEventListener('resize', resizeHandler)
        }

    }, [])

    /* Handler after Browser Size changed
    useEffect(() => {
        function handleResize(e) {
            console.log(e)
        colResizeHandler(e)
        rowResizeHandler(e)
        }

        window.addEventListener('resize', handleResize);  

        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, []);
    */
}
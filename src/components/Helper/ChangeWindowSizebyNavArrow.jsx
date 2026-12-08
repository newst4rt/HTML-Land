


export default function ChangeWindowSizebyNavArrow(direction, rootSizeWidth, resizeColData, setShowArrows, setResizeColData) {

    const ix = direction === "right" ? [0, 2] : [2, 0];
    const offset = rootSizeWidth.current / 100;

    let worker = true;
    let arrowchecker = false;

    let _xa = parseFloat(resizeColData[ix[0]]);
    let _xx = parseFloat(resizeColData[ix[1]]);

    
    /* 
    *  while loop blocks the Javascript main thread...
    *  requestAnimationFrame may be a candidate.
    *  
    *  The callback function in requestAnimationFrame will be executed after repaint. 
    *  - repaint: browser repaints after layout has been changed.
    *  
    */

    function animate() {
        /* Stale Closure */
        if (!arrowchecker) {
            if (_xx  < (rootSizeWidth.current * 0.15)  && direction == "left") {
                setShowArrows([true, false]);
                arrowchecker = true;
            } else if (_xa > (rootSizeWidth.current * 0.85) && direction == "right") {
                setShowArrows([false, true]);
                arrowchecker = true;
            } 
        }

        if (rootSizeWidth.current - _xa < 10 || _xx < 10) {
            _xa = rootSizeWidth.current-18
            _xx = 6;
            worker = false;
        } 
    
        _xa += 10;
        _xx -= 10;

        setResizeColData(prev => prev
            .with(ix[0], `${Math.max(0, _xa)}px`)
            .with(ix[1], `${Math.max(0, _xx)}px`)
        );

        if (worker) {
            requestAnimationFrame(animate);
        } 
    }

    requestAnimationFrame(animate);
}
import { useState, useEffect, useRef, useMemo, useLayoutEffect } from 'react'

/* Stuff */
import { htmlElements } from '/src/assets/HTML-Tags/FormElements'
import { htmlAttributeDescription } from '/src/assets/HTML-Tags/DescriptionAttributes'
import { defaultHTML, defaultCSS } from '/src/components/PlayBrowser/DefaultValues.js'

/* Components */
import SpawnWindow from '/src/components/WindowManager/SpawnWindow.jsx'
import SpawnRow from '/src/components/SpawnRow/SpawnRow.jsx'
import PlayBrowser from '/src/components/PlayBrowser/PlayBrowser.jsx'
import MonacoEditor from '/src/components/MonacoEditor/MonacoEditor.jsx'

 /* Utils */
import ChangeWindowSizebyNavArrow from '/src/components/Helper/ChangeWindowSizebyNavArrow.jsx'

/* Hooks */
import useWindowResizer from '/src/hooks/useWindowResizer'
import useWindowTabChanger from '/src/hooks/useWindowTabChanger'


import '/src/components/SpawnRow.css'

function WindowManager({setToggleWindow, deleteLocalStorage, toggleWindow, toggleMenu}) {

    /* Add Tab in Main Window */
    function addTab(index, value) {
        setToggleWindow(true);
        /* .some() – iterate trough a matrix and return each array */
        if (!spawnedTab.some(x => x.includes(value))) {
            setSpawnedTab([...spawnedTab, [index, value]]);
            setActiveTab(spawnedTab.length);
        } else {
            const index = spawnedTab.findIndex(x => x.includes(value));
            setActiveTab(index);
        }
    }

    /* Add Tab for PlayBrowser */
    function addSubTab(subLen) {

        setSubActiveTabs(prevEle => [
            ...prevEle.slice(0, -1),
            [subLen, `PAGE-${subLen}`],
            ["+", "+"]
        ]);

        setHtmlValue({...htmlValue, [`PAGE-${subLen}`]: "" })
        setCssValue({...cssValue, [`PAGE-${subLen}`]: "" })
    }

    /* Save Session Handler */
    function saveLocalStorage() {
      !deleteLocalStorage.current && localStorage.setItem("pi", JSON.stringify({ spawnedTab, activeTab, resizeMode, resizeColData, resizeRowData, showTabArrow, htmlValue, cssValue, toggleWindow, showArrows, currentSubTab, subActiveTabs, moActiveTab }));
    }

    /* Load Session */
    const saved = useMemo(() => {
            try { return JSON.parse(localStorage.getItem("pi")) ?? {}; } catch { return {}; }
    }, []);

    const [ spawnedTab, setSpawnedTab ] = useState(saved.spawnedTab ?? [])
    const [ activeTab, setActiveTab ] = useState(saved.activeTab ?? 0)

    /* Window Resizer */
    const [ resizeMode, setResizeMode ] = useState(saved.resizeMode ?? false)
    const [ resizeColData, setResizeColData ] = useState(saved.resizeColData ?? ["0.5fr", "6px", "0.5fr"])
    const [ resizeRowData, setResizeRowData ] = useState(saved.resizeRowData ?? ["0.5fr", "6px", "0.5fr"])
    const [ showTabArrow, setTabShowArrow ] = useState(saved.showTabArrow ?? false)
    const [ toggleMobileLayout , setToggleMobileLayout ] = useState(false)

    /* PlayBrowser & Monaco Editor */
    const [htmlValue, setHtmlValue] = useState(saved.htmlValue ?? {"PAGE-1" : defaultHTML, "PAGE-2": ""})
    const [cssValue, setCssValue] = useState(saved.cssValue ?? {"PAGE-1" : defaultCSS, "PAGE-2": ""})

    const [currentSubTab, setCurrentSubTab] = useState(saved.currentSubTab ?? 0)
    const [subActiveTabs, setSubActiveTabs] = useState(saved.subActiveTabs ?? [["0", "PAGE-1"], ["1", "PAGE-2"], ["+", "+"]])
    const [moSubTab, setMoSubTab] = useState([["0", "HTML"], ["1", "CSS"]])
    const [moActiveTab, setMoActiveTab] = useState(0)

    /* Utils */
    const refMainWindow = useRef(null)
    const spawnBoxName = htmlElements.map((x) => x.name)
    const [ changeTabTitle, setChangeTabTitle ] = useState(false) 
    
     /* Viewport Size */
    const rootSizeWidth = useRef(0)
    const rootSizeHeight = useRef(0)
    
     /* Width from Main Window */
    const windowWidth = useRef(0)

    const windowRoot = useRef(0)

    const [showArrows, setShowArrows] = useState([false, false])


    /* Custom Hook */
    useWindowResizer(resizeMode, setResizeMode, resizeColData, setResizeColData, setResizeRowData, refMainWindow, windowRoot, rootSizeWidth, rootSizeHeight, windowWidth, toggleMenu, toggleWindow, setToggleMobileLayout, setShowArrows)
    useWindowTabChanger(changeTabTitle, subActiveTabs, setSubActiveTabs, htmlValue, setHtmlValue, cssValue, setCssValue)


    /* Add new Tab */
    useEffect(() => {
        if (subActiveTabs[currentSubTab][0] === "+") {
            let subLen = subActiveTabs.length-1
            setCurrentSubTab(subLen);
            for (let i = 1; i < 100; i++) {
                if (!subActiveTabs.some((x) => x[1].includes(`PAGE-${i}`))) {
                    subLen = i
                    break
                }
            }
            addSubTab(subLen)

        }
    }, [currentSubTab])

    /* round nav bar || toggle close button after loading from session */
    useEffect(() => {
        spawnedTab.length === 0 ? setToggleWindow(false) : setToggleWindow(true)
    }, [spawnedTab, ""])

    /* useLayoutEffect executes after dom-commit and before browser-paint */
    useLayoutEffect(() => {
        rootSizeWidth.current = window.innerWidth;
        rootSizeHeight.current = window.innerHeight;
        spawnedTab.length === 0 && (rootSizeWidth.current -= 255)
        setResizeColData([(rootSizeWidth.current-3)/2+"px", "6px", (rootSizeWidth.current-3)/2+"px"])
        setResizeRowData([(rootSizeHeight.current-3)/2+"px", "6px", (rootSizeHeight.current-3)/2+"px"])
    }, [])

    useEffect(() => {
        window.addEventListener('pagehide', saveLocalStorage); 
        return () => {
            window.removeEventListener('pagehide', saveLocalStorage)
        }
    /* Stale Closure */
    /* An event listener in React captures the current state, using an empty dependencie array will result in storing the values from first render.  */
    }, [spawnedTab, activeTab, resizeMode, showTabArrow, htmlValue, cssValue, toggleWindow, currentSubTab, subActiveTabs, moActiveTab])

    
    return (
    <>
        <div className="main flex flex-1 min-h-0">
            <div role="navigation" className={`leftMenu z-1 pl-2 pr-4 h-full bg-[#16171D min-w-[255px] pointer-events-auto ${toggleMenu ? "" : "disabled"}`} aria-label="Main">
                <div className="nav-title font-extrabold mt-5">
                    <h4>HTML-TAGs</h4>
                </div>
                <div className="nav-elements absolute left-[11px] border-l-2 border-l-[#ccc] mr-2">
                {spawnBoxName.map((x, index) => (
                <ul key={x} onClick={() => addTab(index, x)} className="nav-block block pb-[1.5px] pt-[1px] hover:bg-white hover:text-black/100 hover:font-medium">
                    <li>
                        <a className="block w-max border-left-[2px solid #ccc] p-[2px_15px_1px_17px] w-full text-sm">{x}</a>
                    </li>
                </ul>
                ))}
                </div>
            </div>
            { spawnedTab.length > 0 &&
            <>
                <div ref={windowRoot} className={`window-root min-h-0 min-w-0 z-1 grid bg-winman w-full ${resizeMode ? " resize-event" : "pointer-events-auto"}`} style={{gridTemplateColumns: resizeColData.join(" ")}}>
                    <SpawnWindow
                        id="spawnrow"
                        addRef={refMainWindow}
                        tabTemplate="column"
                        spawnedTab={spawnedTab} setSpawnedTab={setSpawnedTab}
                        activeTab={activeTab} setActiveTab={setActiveTab}
                        addClass="border-lefft-[4px] border-[#1E1E1E] border-solid rounded-lg"
                        addScrollArrows={true} resizeMode={resizeMode}
                        /* Not satisfied with resizeMode and addScrollArrows. Surely, there is a better solution... */
                    >
                    <div className="window-content">
                      <div className="title-container block border-b-2 border-b-[var(--border)] pb-4 ">
                          <span className="title-spawn spawn-set p-[20px] text-[1.15em] font-font-extrabold tracking-[0.2em]">{htmlElements[spawnedTab[activeTab][0]].name}</span>
                          <span className="description-spawn spawn-set text-[0.9em] font-[250] tracking-[0.1em]">
                            {htmlElements[spawnedTab[activeTab][0]].description}
                          </span>
                      </div>
                      <br />
                        {htmlElements[spawnedTab[activeTab][0]].elements.map((x) => (
                            <SpawnRow key={x.id} prop={x} attDesc={htmlAttributeDescription} toggleMobileLayout={toggleMobileLayout} deleteLocalStorage={deleteLocalStorage} />
                        ))}
                      <br /><br />
                    </div>
                    </SpawnWindow>
                    <div className={`flex flex-col ${!showArrows[0] && !showArrows[1] ? "relative" : ""}`}>
                        {/* tip: using in parent container absolute, and in child relative it release the space from his relative position.*/}
                        <div className={`arrow-sizer absolute ${!showArrows[0] && !showArrows[1] ? "top-[-28px] left-[-24px]" : ""}`}> 
                            <a className={`nav-tag left headline-logo text-[1.85em] mb-0.35 mr-3 ml-auto cursor-move 
                                ${showArrows[0] || showArrows[1] ? 
                                    !showArrows[0] && showArrows[1] 
                                        ? "absolute left-[87vw] bottom-[1px] transform -translate-x-1/2 translate-y-0"
                                        : "disabled" 
                                : ""}`} 
                                onClick={() => ChangeWindowSizebyNavArrow("left", rootSizeWidth, resizeColData, setShowArrows, setResizeColData)} >
                                &lt;
                            </a>

                            {/* <a className="nav-tag headline-logo backslash ml-3 ">/  </a> */}
                            <a className={`nav-tag right headline-logo text-[1.85em] mb-0.35 mx-2 cursor-move 
                                ${showArrows[0] || showArrows[1] ? 
                                    !showArrows[1] && showArrows[0] 
                                        ? "absolute top-[-29px] left-[10vw]" 
                                        : "disabled" 
                                : ""}`} 
                                onClick={() => ChangeWindowSizebyNavArrow("right", rootSizeWidth, resizeColData, setShowArrows, setResizeColData)} >
                                &gt;
                            </a>
                        </div>  
                        <div class="window-split h-full column pointer-events-auto bg-winman column w-1 border-l border-r border-[color-mix(in_srgb,var(--window-bg),white_10%)] hover:(bg-gray-500 rounded-xl)" onPointerDown={() => setResizeMode("col")} >
                        </div>
                    </div>

                    <div className="grid" style={{gridTemplateRows: resizeRowData.join(" ")}}>
                        <SpawnWindow
                        id="playbrowser"
                        addClass="playbrowser-container"
                        >
                            <PlayBrowser htmlValue={htmlValue[subActiveTabs[currentSubTab][1]]} cssValue={cssValue[subActiveTabs[currentSubTab][1]]} />
                        </SpawnWindow>  

                        <div class="window-split row pointer-events-auto bg-winman row w-full cursor border-t border-b border-[color-mix(in_srgb,var(--window-bg),white_10%)] hover:(bg-gray-500 rounded-xl)" onPointerDown={() => setResizeMode("row")} >
                            <div class="split-line w-full h-1 "/>
                        </div>

                        <SpawnWindow 
                            id="playbrowser-tabs"
                            tabTemplate="row"
                            spawnedTab={subActiveTabs} setSpawnedTab={setSubActiveTabs}
                            activeTab={currentSubTab} setActiveTab={setCurrentSubTab}
                            draggable={true}
                            addScrollArrows={true} resizeMode={resizeMode}
                            setChangeTabTitle={setChangeTabTitle}
                        >
                            <MonacoEditor
                                htmlValue={htmlValue}
                                setHtmlValue={setHtmlValue}
                                cssValue={cssValue}
                                setCssValue={setCssValue}
                                currentSubTab={currentSubTab}
                                subActiveTabs={subActiveTabs}
                                moSubTab={moSubTab}
                                setMoSubTab={setMoSubTab}
                                moActiveTab={moActiveTab}
                                setMoActiveTab={setMoActiveTab}
                            />
                        </SpawnWindow>
                        
                    </div>
                </div>
            </>
            }
        </div>
    </>
 )
}

export default WindowManager

import { useState, useRef, useEffect } from 'react'
import { htmlElements } from '/src/assets/HTML-Tags/FormElements'
import { htmlAttributeDescription } from '/src/assets/HTML-Tags/DescriptionAttributes'

import SpawnRow from '/src/components/SpawnRow/SpawnRow'
import TabButtonHandler from '/src/components/WindowManager/TabButtonHandler.jsx'

export default function SpawnWindow({id, tabTemplate, spawnedTab, setSpawnedTab, activeTab, setActiveTab, children, addClass, addRef, draggable, addScrollArrows = false, resizeMode = false, setChangeTabTitle, hideClose}) {



    /* Tab Bar Scroll Arrows */
    useEffect(() => {
        if (!addScrollArrows || resizeMode !== null && spawnedTab?.length <= 1) return

        tabBarMaxWidth.current = document.querySelector(`.rewindow-tab-bar.${id}`).offsetWidth
        tabBarCurrentWidth.current = document.querySelector(`.rewindow-tab-elements.${id}`).offsetWidth
        if (showArrow) {
            const arrowWidth = document.querySelector(`.rewindow-tab-controller.enabled`).offsetWidth
            tabBarCurrentWidth.current += arrowWidth*2
        }

        tabBarCurrentWidth.current > tabBarMaxWidth.current-5 ? setShowArrow(true) : setShowArrow(false)
    }, [spawnedTab, resizeMode])

    const tabBarMaxWidth = useRef(0)
    const tabBarCurrentWidth = useRef(0)
    const [ showArrow, setShowArrow ] = useState(false)
    const [ tabChangeToggle, setTabChangeToggle ] = useState(false)



    return(
            <div 
                ref={addRef && addRef}
                className={`rewindow-container bg-default overflow-hidden ${" " + addClass} ${tabTemplate === "column" ? "flex-col" : tabTemplate === "row" ? "flex-row" : ""}`}
            >
                { spawnedTab && /* Tabbar */
                <div className={`rewindow-tab-bar ${id} ${addScrollArrows ? "arrow-on" : ""} flex bg-[#1E1E1E] text-left flex w-full h-[32px] sticky top-0`}>
                    { addScrollArrows &&
                    <button 
                        className={`rewindow-tab-controller font-bold left px-2 h-full ${showArrow ? "enabled" : "disabled"}`}
                        onClick={(x) => {
                            x.currentTarget.nextSibling.scrollBy({left: -120, behavior: 'smooth'});
                        }}
                    >
                        &lt;
                    </button>
                    }

                    <div className={`rewindow-tab-elements ${id} ${addScrollArrows ? "arrow-on" : ""} flex flex-nowrap bg-[#1E1E1E] window-borderbox-shadow overflow-y-hidden`}>  
                    <TabButtonHandler 
                        id={id}
                        buttons={spawnedTab}
                        stateActiveTab={[activeTab, setActiveTab]} 
                        stateSpawnedTab={[spawnedTab, setSpawnedTab]}
                        buttonClass="rewindow-tab-button uppercase bg-[#1E1E2E] hover:bg-[var(--hover)] p-2 cursor-pointer flex-shrink-0 tracking-wide" 
                        innerButtonTextClass="text-[13px] font-mono"
                        draggable={draggable}
                        hideClose={id === "playbrowser-tabs" && spawnedTab.length < 3 || hideClose ? true : ""}
                        addScrollArrows={addScrollArrows}
                        setChangeTabTitle={setChangeTabTitle}
                    />         

                    </div>
                    { addScrollArrows &&
                    <div 
                        className={`rewindow-tab-controller right px-2 font-bold ml-auto h-full ${showArrow ? "enabled" : "disabled"}`}
                        onClick={(x) => {
                            x.currentTarget.previousSibling.scrollBy({left: 120, behavior: 'smooth'});
                        }}
                    >
                        &gt;
                    </div>
                    }

                </div>
                }
                <div className="rewindow-window-body flex-1 overflow-auto h-full border border-t-[var(--border)] border-[1px]">
                    {children}
                    
                </div>
            </div>
    )


}


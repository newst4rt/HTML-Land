import { useState } from "react";

export default function TabButtonHandler(prop) {
    
    const [ tabChangeToggle, setTabChangeToggle ] = useState(false)

    const tabButtons = prop.buttons.map((x, ix) => (
        prop.setChangeTabTitle && tabChangeToggle == x[1] ? (
            <form key={x[1]} onSubmit={(e) => {
                e.preventDefault()
                prop.setChangeTabTitle([e, prop.stateSpawnedTab, ix])
                setTabChangeToggle(false)
            }}
            >   
                <input type="text" name="newTabName" size={Math.max(x[1].length, 1)} className="sub-formula-input mt-[2px] border-2 border-[var(--border)]" defaultValue={x[1]}/>
                <input type="submit" className="sub-formula-button mt-[2px] border-2 border-[var(--border)] rounded-sm hover:bg-[var(--hover)]" value="✓"/>
            </form>
            ) : 
            
            <button 
                key={x[1]}
                id={x[1]} 
                type="button"
                draggable={prop.draggable}
                className={`self-center z-1 ${prop.buttonClass} ${ix == prop.stateActiveTab[0] ? "bg-[#171726] font-extrabold" : ""}`} 
                onClick={() => prop.stateActiveTab[1](ix)}
                {...(prop.setChangeTabTitle && { onDoubleClick: (e) => setTabChangeToggle(x[1])})}
            >
            <span className={prop.innerButtonTextClass}>{x[1]}</span>

            {ix == prop.stateActiveTab[0] && !prop.hideClose ? 
                <span 
                    title="Close Tab" 
                    aria-label="Close Tab"
                    className="close-button z-2 pl-2 pr-1 text-size-[9px] hover:text-white font-bold" 
                    onClick={(e) => {
                        e.stopPropagation();
                        prop.stateActiveTab[1](prev => Math.max(0, prop.stateActiveTab[0] === (prop.stateSpawnedTab[0].length - (prop.id === "playbrowser-tabs" ? 2 : 1)) ? prev - 1 : prev ))
                        prop.stateSpawnedTab[1](prop.stateSpawnedTab[0].filter((item, index) => index !== ix))
                    }} 
                >
                    x
                </span> 
            : ""}
            </button>
        ))
    
    return tabButtons
}
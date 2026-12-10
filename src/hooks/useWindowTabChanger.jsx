import { useEffect } from 'react'

export default function useWindowTabChanger(
    changeTabTitle,
    subActiveTabs,
    setSubActiveTabs,
    htmlValue,
    setHtmlValue,
    cssValue,
    setCssValue
) {
    /* Change Tab Name */
    useEffect(() => {
        /* guard */
        if (!changeTabTitle) return

        /* collect first all data we need */
        const [e, stateSpawnTab, ix] = changeTabTitle
        const _currentTab = stateSpawnTab[0][ix][1]
        const _targetName = e.target.elements[0].value
        /* return when tab name has not changed */
        if ( _currentTab == _targetName ) return 
        console.log(subActiveTabs)
        /* .some() dive into nested arrays */
        if (subActiveTabs.some(x => x.includes(_currentTab))) return
        const _currenHtml = htmlValue[_currentTab]
        const _currenCss = cssValue[_currentTab]

        setSubActiveTabs(prev => prev.map((x, index) => 
            index === ix ? [ix, _targetName ] : x
        ))
        
        setHtmlValue({...htmlValue, [_targetName]: _currenHtml })
        setCssValue({...cssValue, [_targetName]: _currenCss })

        /* remove old tab names – may there is a better solution available ? */
        setHtmlValue(prev => {
            const updated = { ...prev };
            delete updated[_currentTab];
            return updated;
        });
        setCssValue(prev => {
            const updated = { ...prev };
            delete updated[_currentTab];
            return updated;
        });
        
    }, [changeTabTitle])
}
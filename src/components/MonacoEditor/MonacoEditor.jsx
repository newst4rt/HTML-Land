import Editor from '@monaco-editor/react';
import SpawnWindow from '/src/components/WindowManager/SpawnWindow'


export default function MonacoEditor({
    htmlValue, setHtmlValue,
    cssValue, setCssValue,
    currentSubTab, 
    subActiveTabs, 
    moSubTab, setMoSubTab,
    moActiveTab, setMoActiveTab 
}) {

        function spawnEditor(id, value, setValue) {
            return (            
                <Editor
                    key={`${id}`}
                    options={{ automaticLayout: true }}
                    theme="vs-dark"
                    height="100%"
                    language={moActiveTab === 0 ? "html" : "css"}
                    value={value}
                    onChange={(x) => setValue(prev => ({
                        ...prev,
                        [id]: x ?? ""
                    }))}
                />
            )
        }

        const id = subActiveTabs[currentSubTab][1];
        const value = moActiveTab === 0 ? htmlValue[id] : cssValue[id]
        const setValue = moActiveTab === 0 ? setHtmlValue : setCssValue 
        
        const renderedContent = spawnEditor(id, value, setValue )

        return <SpawnWindow 
            tabTemplate="column"
            spawnedTab={moSubTab} 
            setSpawnedTab={setMoSubTab}
            activeTab={moActiveTab} 
            setActiveTab={setMoActiveTab}
            draggable={true} addClass="h-full"
            hideClose={true}
        >
            {renderedContent}
        </SpawnWindow>
    }
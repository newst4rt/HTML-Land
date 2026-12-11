import CodeBlock from '/src/components/CodeBlock/CodeBlock'
import { useState, cloneElement, useEffect, useMemo } from 'react';
import SpawnRowAttribute from '/src/components/SpawnRow/SpawnRowAttribute';


function SpawnRowBoolAttribute({id, htmlAttributes, boolAtt, setBoolAtt}) {
    
    
    function addBool(target) {
        if (target.checked) {
            setBoolAtt([...boolAtt, target.value]
            );
        } else {
            setBoolAtt(boolAtt.filter((x) => x !== target.value))
        }
    }

    return(   
    <>
        {htmlAttributes.map((x) => (
        <div className="boolElement p-[10px_10px] font-extrabold mr-[7.5px] mb-[11px] text-[0.85em] tracking-[0.25em]  border border-[var(--border)] " key={`${id}-${x}`}>
            <input 
                type="checkbox" 
                className="mr-2"
                onChange={(e) => addBool(e.target)} 
                checked={Array.isArray(boolAtt) && boolAtt.includes(x)}
                id={`${id}-${x}`} value={x}
            />
            <label className="relative -top-[1px]" htmlFor={`${id}-${x}`}>{x}</label>
        </div>
        ))}
    </> 
    )
}

export default function SpawnRow({prop, attDesc, toggleMobileLayout, deleteLocalStorage}) {
    const key = `spawnrow:${prop.id}`;

    const saved = useMemo(() => {
        try { 
            return JSON.parse(localStorage.getItem(key)) ?? {}; 
        } catch { 
            return {}; 
        }
    }, [key]);

    const [active, setActive] = useState(saved.active ?? false);
    const [initRow, setInitRow] = useState(saved.active ?? false);
    const [strAtt, setStrAtt] = useState(saved.strAtt ?? [{ inputSection: "id", inputValue: "" }]);
    const [boolAtt, setBoolAtt] = useState(saved.boolAtt ?? []);
    const [isAdding, setIsAdding] = useState(false);
    const [styleRow, setStyleRow] = useState(saved.styleRow ?? false);
    const [displayCode, setDisplayCode ] = useState(saved.displayCode ?? prop.code);
    const [htmlElement, setHtmlElement ] = useState(prop.component())

    useEffect(() => {
        !deleteLocalStorage.current && localStorage.setItem(key, JSON.stringify({ active, initRow, strAtt, boolAtt, styleRow, displayCode }));
    }, [key, active, initRow, strAtt, boolAtt, styleRow, displayCode]);

    useEffect(() => {

        let _inputValue = ""
        let _boolValue = ""

        strAtt.map((it) => {
            if (it.inputValue) {
                _inputValue += ` ${it.inputSection}=\"${it.inputValue}\"`
            }
        })

        boolAtt.map((it) => {
            if (it) {
                _boolValue += ` ${it}`;
            }
        })

        setDisplayCode(prop.code.replace(new RegExp(
            "\\s*(?=\\/?>)", 
            ''
            ), 
            `${_inputValue}${_boolValue}`
        ))

        setHtmlElement(
            cloneElement(
                prop.component(), {
                ...Object.fromEntries(strAtt.filter(it => it.inputValue !== '' ).map(it => [it.inputSection, it.inputValue])),
                ...Object.fromEntries(boolAtt.filter(Boolean).map(attr => [attr, true]))
                }
            )
        )

    }, [strAtt,boolAtt])

    return(
        <>
            <div className={`${prop.id}-container`}>
                <div className={`${toggleMobileLayout ? "block ml-5" : "grid grid-cols-[2fr_3fr]"} text-left mb-5 mr-4 ${prop.id}`}>
                    <div className="column-one flex text-center m-auto min-w-[285px] justify-center my-9">
                        {htmlElement}
                    </div>
                    <div className="column-two flex min-w-0 flex-grow-1">
                        <CodeBlock id={prop.id} displayCode={displayCode} />
                        <button className="toggle-arrow w-auto ml-4 mr-1" onClick={initRow ? () => setActive(!active) : () => {setInitRow(true); setActive(!active)}}>
                            {active ? '▼' : '◀'}
                        </button>
                    </div>
                </div>
                {initRow ? (
                <div className={`${toggleMobileLayout ? "" : "grid-row grid grid-cols-[2fr_minmax(0,_3fr)]"} text-[1em]  mr-1 ml-5 ${prop.id} ${active ? '' : 'hidden'}`}>
                    <div className="empty-column-1 <sm:hidden"></div>
                        <div className="data-column-2 flex flex-col gap-1">
                            <form>
                                <label className="exp-title t-subspawn">HTML ATTRIBUTES</label>
                                {strAtt.map((input, index) => (
                                    <SpawnRowAttribute
                                            key={`${prop.id}-${input.inputSection}`}
                                            idx={index}
                                            inputs={strAtt}
                                            inputValue={input.inputValue}
                                            inputSection={input.inputSection}
                                            setInputs={setStrAtt}
                                            htmlAttributes={prop.attributes.string}
                                            isAdding={isAdding}
                                            setIsAdding={setIsAdding}
                                            attDesc={attDesc}
                                        />
                                ))}
                            </form>

                            <form>
                                
                                <label className="exp-title mt-[15px] t-subspawn">BOOLEAN ATTRIBUTES</label>
                                <div className="form-row ">
                                    <SpawnRowBoolAttribute
                                        key={`${prop.id}-bool`}
                                        id={prop.id}
                                        htmlAttributes={prop.attributes.bool}
                                        boolAtt={boolAtt}
                                        setBoolAtt={setBoolAtt}
                                    />

                                </div>    
                            </form>
                            {
                                /* 
                                <div className="row-style">
                                <label className="exp-title">CSS STYLE SHEET</label>
                                <button className="toggle-arrow" onClick={() => setStyleRow(!styleRow)}>
                                    {styleRow ? '▼' : '◀'}
                                </button>
                                </div>
                                <div className="form-row">
                                    <textarea className={styleRow ? null : "disabled"}></textarea>
                                </div>
                                */
                            }
                        </div>


                </div>
                ) : null}
            </div>
        </>
    )
}